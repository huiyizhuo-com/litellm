# 官网本地验收

2026 年 12 月 1 日在 `litellm_huiyizhuo_marketing_affectui` 分支验证，最终产品提交为 `ceb3602d4221f8c4778e62a71e22a451a844ca33`。未部署预览或生产环境，未变更生产配置。完整代理使用源码目录中的最终官网构建产物。

基线使用 `0c22163c781ac3b1da751e6190f6409e34338b70` 的完整 Git 归档，导出到外盘专属目录，没有修改当前工作区。通过基线 CLI 在 4197 端口启动两个 worker，沿用相同临时配置和 Redis。源路径检查确认加载的是导出目录的 `proxy_server.py`。仅复用未改动的 native 扩展，SHA-256 和启动步骤见 `baseline-procedure.txt`，控制台使用归档中的原有产物。worker 84401 和 84201 均完成 startup。

`http-before.json` 保存 22 项基线请求。原首页显示 Swagger，指南、采购定价等新增内容页和 `/docs` 均返回 JSON 404。`home-before.png` 为基线首页，`home-desktop.png` 为最终提交的官网首页。基线 HTTP 可用相同采集脚本重跑。

```sh
rtk proxy .venv/bin/python deploy/huiyizhuo/evidence/marketing-20261201/audit-http.py \
  --base-url http://127.0.0.1:4197 \
  --commit 0c22163c781ac3b1da751e6190f6409e34338b70 --baseline \
  > deploy/huiyizhuo/evidence/marketing-20261201/http-before.json
```

官网构建输出 15 个预渲染路径，包含 `/404`，另有 `404.html`。代理显式挂载首页、13 个内容页、图标和静态资源，不注册兜底通配路由。未知路径继续返回 FastAPI JSON 404。独立静态托管可以使用 `404.html`，完整代理不把 API 错误转换成官网 HTML。

`http-after.json` 保存最终提交的 35 项真实 HTTP 断言，全部通过。采集时间为 `2026-11-30T18:21:02.936036+00:00`，对应北京时间 12 月 1 日 02:21。所有公开内容页、CSS、JS、图标、Swagger 和原控制台入口返回 200，首页、指南和图标的 HEAD 请求也返回 200。`/health/readiness` 返回 healthy，数据库显示未连接。未知路径返回 JSON 404，GET `/embeddings`、`/completions`、`/login` 返回 JSON 405。匿名 POST `/v1/chat/completions` 和 `/v1/embeddings` 返回原有 JSON 401。`/openapi.json` 保留聊天 API，未混入官网页面。未配置模型，未调用真实供应商。

本次代理使用独立 Redis 容器 `huiyizhuo-site-qa-redis-20261201`，监听 `127.0.0.1:6396`，禁用持久化。配置来自 `litellm/proxy/dev_config.yaml` 的副本，清空 `model_list`，router Redis 和 coordination Redis 均指向该实例。配置中的 master key 为临时随机值，不归档。禁用 dotenv 并移除数据库环境变量，避免使用仓库运营配置。

在仓库根目录执行以下准备命令。脚本创建权限为 0700 的临时目录和权限为 0600 的配置，并启动固定摘要的 Redis 镜像。已有同名容器时不要重复运行，重新准备会改写临时密钥。

```sh
rtk proxy sh deploy/huiyizhuo/evidence/marketing-20261201/setup-qa.sh
```

Redis 镜像固定为 `redis@sha256:7f7d30b7fdd09467bac58198a1f166dd69789d348d4fe859cccb20e0cf287fbe`。在另一终端从仓库根目录启动真实 CLI。

```sh
rtk proxy env -u DOCS_URL -u NO_DOCS -u ROOT_REDIRECT_URL \
  -u DATABASE_URL -u DIRECT_URL -u DATABASE_READ_URL \
  PYTHON_DOTENV_DISABLED=1 LITELLM_MODE=PRODUCTION \
  LITELLM_LOCAL_MODEL_COST_MAP=True \
  .venv/bin/python litellm/proxy/proxy_cli.py \
  --config /tmp/huiyizhuo-site-qa-20261201/config.yaml \
  --host 127.0.0.1 --port 4196 --num_workers 2 \
  --detailed_debug --reload --use_v2_migration_resolver
```

uvicorn 0.51.0 的本次 reload 确实启动两个 server worker。最终启动日志时间为 02:09:34，包含 PID 50379 和 50380，各自完成 startup。日志位于临时目录的 `proxy-after.log`，未归档完整启动日志。初次错误曾被旧 QA 进程的端口占用掩盖，清理了仅属于本任务的旧进程后重新启动。

CLI 启动后，在仓库根目录执行 HTTP 验收。

```sh
rtk proxy .venv/bin/python deploy/huiyizhuo/evidence/marketing-20261201/audit-http.py \
  --base-url http://127.0.0.1:4196 \
  --commit ceb3602d4221f8c4778e62a71e22a451a844ca33 \
  > deploy/huiyizhuo/evidence/marketing-20261201/http-after.json
```

`audit-routing.sh` 可在仓库根目录重跑，结果为 `routing-config-audit.jsonl`。它在四个独立进程中使用真实应用和 TestClient，不运行 lifespan。默认官网路由与 API 没有相同路径及 GET 方法冲突，旧根 home 是预期的后备路由。`NO_DOCS=True` 关闭文档，显式 `DOCS_URL=/` 保留根 Swagger，`ROOT_REDIRECT_URL=/ui/` 保留根 307。后两种配置中的根路径重叠为有意保留。此隔离检查用于配置组合，不代表真实 CLI 或供应商验收。

```sh
rtk proxy sh deploy/huiyizhuo/evidence/marketing-20261201/audit-routing.sh \
  > deploy/huiyizhuo/evidence/marketing-20261201/routing-config-audit.jsonl
```

Ego Lite 在真实 CLI 上打开首页，点击文档入口进入 `/guide`，通过点击切换 Python，再用方向键回到 cURL。点击 API 文档打开 Swagger。首页的密钥入口进入已有登录表单，并保持原有登录跳转逻辑。补充交互记录见 `browser-interactions.json`。没有登录或变更业务数据。

`mobile-layout.json` 记录首页、指南、供应商、排行榜和状态页在 390 与 320 像素宽度下的实际文档宽度，均无横向溢出。手机菜单展示 8 个链接，实际点击供应商入口完成跳转。指南、手机首页及两档菜单截图采集于 `0061e17`，此后至最终产品提交官网 UI 源码未变化。桌面首页已在最终提交重新采集。`swagger-after.png` 和 `login-after.png` 为最终代理上的补充截图。

`affectui-source-audit.json` 保存三个组件的 SHA-256。与本次 affectUI MCP 返回的原始源码比较，仅去除路径注释和文件尾空白后完全一致。没有改写组件样式和动效。434 条官网内部链接及锚点复核通过，业务入口另外执行了上述 HTTP 和浏览器检查。

前端测试通过 5 项。官网静态路由测试通过 2 项。拆分组件映射测试通过 65 项，包含 gateway 与 backend 的真实 lifespan 裁剪回归。两项裁剪回归执行过修复前失败验证，但完整 RED 日志未归档。OpenAPI 回归的修复前失败记录见 `openapi-regression-red.txt`，该文件是失败输出的转录，不是完整 pytest 日志。最终两份 Python 测试合计 67 项通过，产生 192 条警告。Python Ruff、格式、TypeScript noEmit、类型纪律、品牌基线类型门禁以及 Dashboard API 类型生成检查通过，`schema.d.ts` 无漂移。范围与结果汇总见 `checks-summary.json`。

```sh
rtk npm test
rtk npm run build
rtk proxy env PYTHON_DOTENV_DISABLED=1 LITELLM_LOCAL_MODEL_COST_MAP=True \
  .venv/bin/python -m pytest tests/unit/proxy/test_public_site.py \
  tests/unit/proxy/test_component_allowlists.py -q
rtk docker build --target marketing-builder \
  -f litellm/deploy/docker/Dockerfile -t huiyizhuo-site-qa:20261201 .
```

前两个 npm 命令在 `litellm/ui/huiyizhuo-site` 目录执行，Python 与 Docker 命令在仓库根目录执行。最终 `marketing-builder` 成功，镜像摘要为 `sha256:1ae7178cce14d04aa85ded641e12ef33fc7743b0e4a2fe1e9b10362a3bb24134`。完整 runtime 镜像的先前尝试在原 Dashboard 构建阶段触及 Node 堆上限，未完成，不能将官网阶段成功当成完整镜像通过。

既有 CI 分片覆盖检查 51 项通过、2 项失败，失败原因是原有 `tests/unit/proxy/supplier_portal` 未纳入分片。本任务未修改该目录或 CI 分片配置。最终 `make check` 已完整通过，命令为 `rtk proxy env UV_PYTHON_PREFERENCE=only-managed PYTHON_DOTENV_DISABLED=1 LITELLM_LOCAL_MODEL_COST_MAP=True make check BASE_REF=origin/litellm_huiyizhuo`。完整检查输出归档为 `make-check.log`。Python 检查、Ruff strict、类型纪律、测试质量、OpenAPI 文档、品牌基线类型预算和 API 类型同步均通过。独立的 e2e 文件变更检查与 Dashboard lint 因本分支无对应文件变更而跳过，Python lint 内部仍执行了 e2e basedpyright，结果为 0 errors。官网前端另按上述 npm 命令验证。

本次 QA 的 4196、4197 监听已关闭，专属 Redis 容器和外盘基线源码导出已回收，临时密钥配置已删除。未清理其他服务或未提交产物。

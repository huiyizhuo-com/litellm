# 汇一桌官网

官网采用 React 19、Vite 和 affectUI，构建时预渲染首页、接入指南及产品内容页。业务入口复用已有 `/ui` 控制台，官网不保存密钥、不发送模型请求，也不展示虚构的报价、质量排名或服务承诺。

在本目录执行以下命令开发和检查。

```sh
rtk npm ci
rtk npm run dev
rtk npm test
rtk npm run build
```

开发服务器将控制台、控制台资源和健康检查转发到预览环境。`VITE_CONSOLE_ORIGIN` 可以指定业务入口的站点地址，默认使用同源路径。`npm run preview` 只预览官网静态内容，完整路由需要通过 LiteLLM 代理验证。

`dist` 为公开构建产物，`.ssr` 是预渲染中间产物，二者均不提交。Docker 的 `marketing-builder` 阶段独立构建官网，将结果交给 runtime 镜像的 `/var/lib/litellm/site`。本地代理在该目录不存在时使用本目录的 `dist`。

affectUI 使用 clean 风格，保留组件自带样式和动效，通过公开 props 绑定菜单、代码语言及复制状态。`Button`、`CodeBlock` 和 `ModelOrbit` 来源于 affectUI。组件认证只供安装时使用，将 `AFFECTUI_TOKEN` 保存在忽略的 `.env.local` 中，不能使用 `VITE_` 前缀或加入构建产物。

API 文档默认在 `/docs`，官网指南在 `/guide`。显式 `DOCS_URL`、`NO_DOCS` 和 `ROOT_REDIRECT_URL` 保留原有优先级。官网只随完整代理提供，拆分 gateway 和 backend 保留原根接口。

验收记录见仓库的 `deploy/huiyizhuo/evidence/marketing-20261201/README.md`。

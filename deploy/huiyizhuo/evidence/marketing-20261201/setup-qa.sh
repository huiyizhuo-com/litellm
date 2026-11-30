#!/bin/sh
set -eu

rtk proxy .venv/bin/python - <<'PY'
from pathlib import Path
import secrets
import yaml

root = Path("/tmp/huiyizhuo-site-qa-20261201")
root.mkdir(mode=0o700, exist_ok=True)
root.chmod(0o700)
source = yaml.safe_load(Path("litellm/proxy/dev_config.yaml").read_text())
config = {
    "model_list": [],
    "litellm_settings": {"drop_params": source["litellm_settings"]["drop_params"]},
    "router_settings": {"redis_host": "127.0.0.1", "redis_port": 6396},
    "general_settings": {
        "master_key": secrets.token_urlsafe(32),
        "coordination_redis": {"host": "127.0.0.1", "port": 6396},
    },
}
path = root / "config.yaml"
path.write_text(yaml.safe_dump(config))
path.chmod(0o600)
PY

rtk docker run -d --name huiyizhuo-site-qa-redis-20261201 \
  -p 127.0.0.1:6396:6379 \
  redis@sha256:7f7d30b7fdd09467bac58198a1f166dd69789d348d4fe859cccb20e0cf287fbe \
  redis-server --save '' --appendonly no

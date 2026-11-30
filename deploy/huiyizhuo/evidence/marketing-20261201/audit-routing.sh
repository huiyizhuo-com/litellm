#!/bin/sh
set -eu

for scenario in default no_docs explicit_root_docs root_redirect; do
    rtk proxy .venv/bin/python - "$scenario" <<'PY'
import json
import os
import sys

os.environ["PYTHON_DOTENV_DISABLED"] = "1"
for key in tuple(os.environ):
    if key.startswith("DATABASE_") or key in (
        "DIRECT_URL", "IAM_TOKEN_DB_AUTH", "AZURE_POSTGRESQL_AUTH", "LITELLM_MASTER_KEY",
        "DOCS_URL", "NO_DOCS", "ROOT_REDIRECT_URL",
    ):
        os.environ.pop(key, None)

scenario = sys.argv[1]
settings = {
    "default": {},
    "no_docs": {"NO_DOCS": "True"},
    "explicit_root_docs": {"DOCS_URL": "/"},
    "root_redirect": {"ROOT_REDIRECT_URL": "/ui/"},
}
os.environ.update(settings[scenario])

from fastapi.testclient import TestClient
from litellm.proxy.proxy_server import app, docs_url, public_site_available

site_routes = tuple(route for route in app.routes if str(getattr(route, "name", "")).startswith("public_site:"))
conflicts = []
for route in site_routes:
    for other in app.routes:
        if other is route or str(getattr(other, "name", "")).startswith("public_site:"):
            continue
        if getattr(route, "path", None) != getattr(other, "path", None):
            continue
        shared = set(getattr(route, "methods", ()) or ()) & set(getattr(other, "methods", ()) or ())
        if shared and not (getattr(route, "path", None) == "/" and getattr(other, "name", None) == "home"):
            conflicts.append({"path": route.path, "methods": sorted(shared), "name": other.name})

client = TestClient(app, follow_redirects=False)

def result(path):
    response = client.get(path)
    return {
        "path": path, "status": response.status_code,
        "content_type": response.headers.get("content-type"),
        "location": response.headers.get("location"), "swagger": "SwaggerUIBundle" in response.text,
    }

print(json.dumps({
    "scenario": scenario, "site_available": public_site_available, "docs_url": docs_url,
    "route_count": len(site_routes), "conflicts": conflicts,
    "responses": [result(path) for path in ("/", "/docs", "/guide", "/missing", "/embeddings", "/completions", "/login")],
    "public_pages": [result(route.path) for route in site_routes if getattr(route, "methods", None)],
}, ensure_ascii=False))
PY
done

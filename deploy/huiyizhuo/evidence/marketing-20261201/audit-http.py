import argparse
import datetime
import json
import re
import urllib.error
import urllib.request


parser = argparse.ArgumentParser()
parser.add_argument("--base-url", default="http://127.0.0.1:4196")
parser.add_argument("--commit", required=True)
parser.add_argument("--baseline", action="store_true")
args = parser.parse_args()
results = []


def request(method, path, body=None):
    payload = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(
        args.base_url + path,
        data=payload,
        method=method,
        headers={"Content-Type": "application/json"} if payload else {},
    )
    try:
        response = urllib.request.urlopen(req, timeout=30)
    except urllib.error.HTTPError as error:
        response = error
    with response:
        text = response.read().decode()
        content_type = response.headers.get_content_type()
        row = {"method": method, "path": path, "status": response.status, "type": content_type}
        if content_type == "text/html":
            title = re.search(r"<title>(.*?)</title>", text)
            row["title"] = title.group(1) if title else None
            row["swagger"] = "SwaggerUIBundle" in text
        if content_type == "application/json" and method != "HEAD":
            data = json.loads(text)
            if path == "/openapi.json":
                row["contains_chat_api"] = "/v1/chat/completions" in data["paths"]
                row["contains_site_pages"] = any(path in data["paths"] for path in ("/guide", "/suppliers"))
            elif method == "POST":
                row["error_type"] = data.get("error", {}).get("type")
            else:
                row["body"] = data
        results.append(row)
        return row, text


home, home_html = request("GET", "/")
pages = (
    "/guide", "/pricing", "/enterprise", "/suppliers", "/leaderboard", "/routing", "/about",
    "/support", "/data", "/trust", "/status", "/terms", "/privacy",
)
for path in pages:
    row, _ = request("GET", path)
    if not args.baseline:
        assert row["status"] == 200 and row["type"] == "text/html", row

for path in ("/docs", "/site-mark.svg", "/health/readiness", "/missing", "/v1/unknown", "/embeddings", "/completions", "/login"):
    row, _ = request("GET", path)
    if not args.baseline:
        expected = 404 if path in ("/missing", "/v1/unknown") else 405 if path in ("/embeddings", "/completions", "/login") else 200
        assert row["status"] == expected, row

if not args.baseline:
    assert home["type"] == "text/html" and not home["swagger"], home
    for path in ("/ui/", "/ui/model_hub", "/ui/login", "/ui/chat", "/ui/providers/apply"):
        row, _ = request("GET", path)
        assert row["status"] == 200 and row["type"] == "text/html", row
    for path in sorted(set(re.findall(r'(?:src|href)="(/site-assets/[^\"]+)"', home_html))):
        row, _ = request("GET", path)
        assert row["status"] == 200, row
    for path in ("/", "/guide", "/site-mark.svg"):
        row, _ = request("HEAD", path)
        assert row["status"] == 200, row
    for path in ("/v1/chat/completions", "/v1/embeddings"):
        row, _ = request("POST", path, {})
        assert row["status"] == 401 and row["error_type"] == "auth_error", row
    schema, _ = request("GET", "/openapi.json")
    assert schema["contains_chat_api"] and not schema["contains_site_pages"], schema

print(json.dumps({
    "commit": args.commit,
    "captured_at": datetime.datetime.now(datetime.timezone.utc).isoformat(),
    "base_url": args.base_url,
    "baseline": args.baseline,
    "responses": results,
}, ensure_ascii=False, indent=2))

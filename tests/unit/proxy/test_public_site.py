from collections.abc import Mapping
from pathlib import Path
from typing import Final

from fastapi import FastAPI
from fastapi.routing import APIRoute
from fastapi.testclient import TestClient

from litellm.proxy.public_site import mount_public_site


def test_mounted_public_site_serves_pages_assets_and_preserves_api_routes(tmp_path: Path) -> None:
    site: Final[Path] = tmp_path / "site"
    (site / "suppliers").mkdir(parents=True)
    (site / "site-assets").mkdir()
    (site / "index.html").write_text("home", encoding="utf-8")
    (site / "suppliers" / "index.html").write_text("suppliers", encoding="utf-8")
    (site / "site-mark.svg").write_text("<svg />", encoding="utf-8")
    (site / "site-assets" / "site.css").write_text("body { color: black; }", encoding="utf-8")
    (site / "404.html").write_text("not found", encoding="utf-8")

    app: Final[FastAPI] = FastAPI(docs_url="/docs")

    @app.get("/health/readiness")
    def readiness() -> Mapping[str, str]:
        return {"status": "healthy"}

    @app.post("/embeddings")
    def embeddings() -> Mapping[str, str]:
        return {"status": "accepted"}

    mount_public_site(app, str(site))
    client: Final[TestClient] = TestClient(app)
    homepage: Final = client.get("/")
    api_docs: Final = client.get("/docs")
    supplier_page: Final = client.get("/suppliers")
    brand_mark: Final = client.get("/site-mark.svg")
    asset: Final = client.get("/site-assets/site.css")
    readiness_response: Final = client.get("/health/readiness")
    not_found: Final = client.get("/missing")
    api_not_found: Final = client.get("/v1/unknown")
    wrong_method: Final = client.get("/embeddings")

    assert homepage.status_code == 200
    assert homepage.text == "home"
    assert api_docs.status_code == 200
    assert "SwaggerUIBundle" in api_docs.text
    assert supplier_page.status_code == 200
    assert supplier_page.text == "suppliers"
    assert brand_mark.status_code == 200
    assert brand_mark.text == "<svg />"
    assert asset.status_code == 200
    assert asset.text == "body { color: black; }"
    assert readiness_response.json() == {"status": "healthy"}
    assert not_found.status_code == 404
    assert not_found.json() == {"detail": "Not Found"}
    assert api_not_found.status_code == 404
    assert api_not_found.json() == {"detail": "Not Found"}
    assert wrong_method.status_code == 405
    assert wrong_method.json() == {"detail": "Method Not Allowed"}

    for route in app.routes:
        if isinstance(route, APIRoute):
            route.include_in_schema = True
    app.openapi_schema = None
    assert set(app.openapi()["paths"]) == {"/health/readiness", "/embeddings"}


def test_public_site_is_not_mounted_without_a_built_index(tmp_path: Path) -> None:
    app: Final[FastAPI] = FastAPI()
    client: Final[TestClient] = TestClient(app)

    mount_public_site(app, str(tmp_path / "missing"))

    assert client.get("/").status_code == 404

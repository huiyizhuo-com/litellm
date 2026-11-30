import os
from collections.abc import Awaitable, Callable

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from starlette.requests import Request


def _serve_file(path: str) -> Callable[[Request], Awaitable[FileResponse]]:
    async def response(request: Request) -> FileResponse:
        return FileResponse(path)

    return response


def mount_public_site(app: FastAPI, directory: str) -> None:
    if not os.path.isfile(os.path.join(directory, "index.html")):
        return

    app.add_route(
        "/",
        _serve_file(os.path.join(directory, "index.html")),
        methods=["GET"],
        include_in_schema=False,
        name="public_site:/",
    )
    app.add_route(
        "/site-mark.svg",
        _serve_file(os.path.join(directory, "site-mark.svg")),
        methods=["GET"],
        include_in_schema=False,
        name="public_site:mark",
    )
    app.mount("/site-assets", StaticFiles(directory=os.path.join(directory, "site-assets")), name="public_site:assets")
    for page_name in sorted(os.listdir(directory)):
        if not page_name.isidentifier() or not os.path.isfile(os.path.join(directory, page_name, "index.html")):
            continue
        app.add_route(
            f"/{page_name}",
            _serve_file(os.path.join(directory, page_name, "index.html")),
            methods=["GET"],
            include_in_schema=False,
            name=f"public_site:/{page_name}",
        )

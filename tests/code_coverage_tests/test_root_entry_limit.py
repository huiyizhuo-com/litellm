import os
import subprocess
from pathlib import Path
from typing import Final

import pytest
import yaml

_WORKFLOW: Final = Path(__file__).resolve().parents[2] / ".github/workflows/root-entry-limit.yml"
_BRAND: Final = "huiyizhuo-com/litellm"


@pytest.mark.parametrize(
    ("repository", "extra", "expected"),
    [(_BRAND, False, 0), (_BRAND, True, 1), ("other/litellm", False, 1)],
)
def test_only_brand_entries_are_outside_the_root_budget(
    tmp_path: Path, repository: str, extra: bool, expected: int
) -> None:
    step: Final = yaml.safe_load(_WORKFLOW.read_text())["jobs"]["root-entry-limit"]["steps"][-1]
    for index in range(15):
        (tmp_path / f"entry-{index}").touch()
    (tmp_path / "FORK_EDITION.md").touch()
    (tmp_path / "deploy/huiyizhuo").mkdir(parents=True)
    if extra:
        (tmp_path / ".unexpected").touch()
    result: Final = subprocess.run(
        ["bash", "-eo", "pipefail", "-c", step["run"]],
        cwd=tmp_path,
        env={**os.environ, **{key: str(value) for key, value in step["env"].items()}, "GITHUB_REPOSITORY": repository},
        capture_output=True,
        text=True,
        check=False,
    )
    assert result.returncode == expected, result.stdout + result.stderr

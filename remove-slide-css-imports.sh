#!/bin/bash

python3 - <<'PY'
from pathlib import Path
import re

slides_dir = Path("src/slides")

if not slides_dir.exists():
    raise SystemExit("Error: src/slides folder not found. Run this from the project root.")

for file in slides_dir.glob("Slide*.jsx"):
    match = re.search(r"Slide(\d+)", file.name)

    if not match or not (8 <= int(match.group(1)) <= 21):
        continue

    content = file.read_text(encoding="utf-8")

    updated = re.sub(
        r'^[ \t]*import\s+["\'](?:\.\./)+styles/slides/slide-\d+\.css["\'];?[ \t]*\n?',
        '',
        content,
        flags=re.MULTILINE
    )

    if updated != content:
        file.write_text(updated, encoding="utf-8")
        print(f"Updated: {file.name}")

print("Finished.")
PY

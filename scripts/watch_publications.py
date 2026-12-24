#!/usr/bin/env python3
"""Regenerate publication feeds whenever the local CV or metadata changes."""
import subprocess
import sys
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
DATA = HERE.parent / "content" / "publications"
SOURCE = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("/root/autodl-tmp/My-Latex-Space/CV_yawen/publications_google.bib")
WATCHED = [SOURCE, HERE / "update_publications.py", *(
    DATA / name for name in (
        "links.json", "topics.json", "author_metadata.json", "venues.json", "ccf.json", "overrides.json"
    )
)]

def snapshot():
    return tuple(path.stat().st_mtime_ns if path.exists() else None for path in WATCHED)

last = None
print("Watching bibliography and publication metadata. Press Ctrl+C to stop.", flush=True)
try:
    while True:
        current = snapshot()
        if current != last:
            result = subprocess.run([sys.executable, str(HERE / "update_publications.py"), str(SOURCE)], check=False)
            if result.returncode:
                print("Generation failed; fix the input and save it to retry.", flush=True)
            last = current
        time.sleep(2)
except KeyboardInterrupt:
    pass

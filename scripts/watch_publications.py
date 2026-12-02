#!/usr/bin/env python3
"""Regenerate publication feeds whenever the local CV or metadata changes."""
import subprocess
import sys
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
DATA = HERE.parent / "content" / "publications"
SOURCE = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("/root/autodl-tmp/My-Latex-Space/CV_yawen/publications_google.bib")
WATCHED = [SOURCE, DATA / "links.json", DATA / "topics.json", DATA / "author_metadata.json"]

def snapshot():
    return tuple(path.stat().st_mtime_ns if path.exists() else None for path in WATCHED)

last = None
print("Watching publication bibliography, links, and topics. Press Ctrl+C to stop.", flush=True)
try:
    while True:
        current = snapshot()
        if current != last:
            subprocess.run([sys.executable, str(HERE / "update_publications.py"), str(SOURCE)], check=False)
            last = current
        time.sleep(2)
except KeyboardInterrupt:
    pass

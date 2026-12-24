"""Shared paths for publication generation and watching."""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "content" / "publications"
DEFAULT_BIB = Path("/root/autodl-tmp/My-Latex-Space/CV_yawen/publications_google.bib")

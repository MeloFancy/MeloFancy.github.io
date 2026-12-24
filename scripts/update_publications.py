#!/usr/bin/env python3
"""Refresh the site's publication data from the CV's Google Scholar export."""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "content" / "publications"
DEFAULT_BIB = Path("/root/autodl-tmp/My-Latex-Space/CV_yawen/publications_google.bib")
SOURCE = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_BIB
TARGET = ROOT / "publications.js"
JSON_TARGET = ROOT / "publications.json"
LINKS = json.loads((DATA / "links.json").read_text(encoding="utf-8"))
OVERRIDES = json.loads((DATA / "overrides.json").read_text(encoding="utf-8"))
TOPICS = json.loads((DATA / "topics.json").read_text(encoding="utf-8"))
AUTHOR_METADATA = json.loads((DATA / "author_metadata.json").read_text(encoding="utf-8"))
CCF = json.loads((DATA / "ccf.json").read_text(encoding="utf-8"))

SHORT_VENUES = {
    "Findings of the Association for Computational Linguistics: EMNLP": "EMNLP",
    "Empirical Methods in Natural Language Processing": "EMNLP",
    "International Conference on Machine Learning": "ICML",
    "Association for Computational Linguistics": "ACL",
    "AAAI Conference on Artificial Intelligence": "AAAI",
    "IEEE Transactions on Software Engineering": "TSE",
    "ACM Transactions on Software Engineering and Methodology": "TOSEM",
    "international symposium on software testing and analysis": "ISSTA",
    "international conference on software engineering": "ICSE",
    "European Software Engineering Conference": "FSE",
    "arXiv": "arXiv",
}

AWARDS = {
    "wang2020deep": {
        "venue": "IEEE RE 2020",
        "nameEn": "Distinguished Paper Award",
        "nameZh": "杰出论文奖",
    },
}

PRESENTATIONS = {
    "wang2026deft": {"venue": "ACL 2026", "format": "oral"},
}

def clean(value):
    value = value.strip().strip("{}").replace("{", "").replace("}", "")
    value = value.replace(r"\textendash", "–").replace(r"\textemdash", "—").replace(r"\&", "&")
    return re.sub(r"\s+", " ", value)

def ccf_for_venue(venue):
    """Resolve a publication venue to its maintained CCF venue record."""
    normalized = clean(venue).casefold()
    for alias in CCF["venueAliases"]:
        if alias["match"].casefold() in normalized:
            rating = CCF["venues"].get(alias["venue"])
            if not rating:
                raise ValueError(f"Unknown CCF venue key {alias['venue']!r} for {venue!r}")
            result = {"label": rating["label"]}
            if alias.get("mainVenueOnly"):
                result["label"] += "†"
                result["source"] = "main-venue"
            elif rating.get("list") == "chinese-journals-2025":
                result["source"] = "chinese-journal-2025"
            return result
    return None

def parse(text):
    records = []
    non_first_author_review = []
    for match in re.finditer(r"^@(\w+)\s*\{([^,]+),", text, re.M):
        start = match.end()
        depth = 1
        pos = start
        while pos < len(text) and depth:
            if text[pos] == "{":
                depth += 1
            elif text[pos] == "}":
                depth -= 1
            pos += 1
        block = text[start:pos - 1]
        fields = {}
        for field in re.finditer(r"^\s*(\w+)\s*=\s*\{", block, re.M):
            i = field.end()
            field_depth = 1
            value_start = i
            while i < len(block) and field_depth:
                if block[i] == "{":
                    field_depth += 1
                elif block[i] == "}":
                    field_depth -= 1
                i += 1
            fields[field.group(1).lower()] = clean(block[value_start:i - 1])
        key = match.group(2).strip()
        link = LINKS.get(key)
        override = OVERRIDES.get(key, {})
        venue = override.get("venue") or fields.get("booktitle") or fields.get("journal") or "Manuscript"
        short = next((abbr for name, abbr in SHORT_VENUES.items() if name.lower() in venue.lower()), venue)
        authors = []
        for author in fields.get("author", "").split(" and "):
            author = clean(author)
            if "," in author:
                surname, given = author.split(",", 1)
                author = given.strip() + " " + surname.strip()
            authors.append(author)
        authors = AUTHOR_METADATA.get("authorOverrides", {}).get(key, authors)
        if key in AUTHOR_METADATA.get("starredAuthors", []):
            # The first-listed author is never marked with an asterisk. Use
            # either English or Chinese spelling for the author's own name.
            own_names = {"Yawen Wang", "王亚文"}
            first_author_is_self = bool(authors and authors[0].rstrip("*") in own_names)
            authors = [
                author.rstrip("*") + "*"
                if index > 0 and not first_author_is_self and author.rstrip("*") in own_names
                else author.rstrip("*")
                for index, author in enumerate(authors)
            ]
        if (short == "arXiv" or venue == "Manuscript") and not override.get("venue"):
            continue
        own_names = {"Yawen Wang", "王亚文"}
        if any(author.rstrip("*") in own_names for author in authors[1:]) and key not in AUTHOR_METADATA.get("reviewedNonFirstAuthors", []):
            non_first_author_review.append(key)
        if not link:
            if fields.get("doi"):
                link = {"url": "https://doi.org/" + fields["doi"]}
            elif fields.get("url", "").startswith(("https://", "http://")):
                link = {"url": fields["url"]}
            else:
                raise ValueError(f"No publication page for {match.group(2).strip()}; add a DOI, URL, or link override")
        record = {
            "key": key,
            "title": fields.get("title", ""),
            "authors": ", ".join(authors),
            "venue": venue,
            "shortVenue": short,
            "year": override.get("year", int(fields.get("year", "0"))),
            "type": override.get("type") or ("journal" if match.group(1).lower() == "article" else "conference"),
            "topic": TOPICS.get(key, "other"),
            "url": link["url"],
        }
        ccf = ccf_for_venue(venue)
        if ccf:
            record["ccf"] = ccf
        if key in AWARDS:
            record["award"] = AWARDS[key]
        if key in PRESENTATIONS:
            record["presentation"] = PRESENTATIONS[key]
        records.append(record)
    if non_first_author_review:
        print("Confirm whether these non-first-author papers need * before adding them to content/publications/author_metadata.json:")
        print("  " + ", ".join(non_first_author_review))
    return sorted(records, key=lambda pub: (-pub["year"], pub["title"].casefold()))

records = parse(SOURCE.read_text(encoding="utf-8"))
payload = json.dumps(records, ensure_ascii=False, indent=2)
TARGET.write_text("window.PUBLICATIONS = " + payload + ";\n", encoding="utf-8")
JSON_TARGET.write_text(payload + "\n", encoding="utf-8")
print(f"Wrote {len(records)} publications to {TARGET}")

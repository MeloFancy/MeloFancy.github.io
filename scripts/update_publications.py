#!/usr/bin/env python3
"""Refresh the site's publication data from the CV's Google Scholar export."""
import json
import re
import sys
from pathlib import Path
from publication_paths import ROOT, DATA, DEFAULT_BIB

SOURCE = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_BIB
TARGET = ROOT / "publications.js"
JSON_TARGET = ROOT / "publications.json"
LINKS = json.loads((DATA / "links.json").read_text(encoding="utf-8"))
OVERRIDES = json.loads((DATA / "overrides.json").read_text(encoding="utf-8"))
TOPICS = json.loads((DATA / "topics.json").read_text(encoding="utf-8"))
AUTHOR_METADATA = json.loads((DATA / "author_metadata.json").read_text(encoding="utf-8"))
CCF = json.loads((DATA / "ccf.json").read_text(encoding="utf-8"))
VENUES = json.loads((DATA / "venues.json").read_text(encoding="utf-8"))
HIGHLIGHTS = json.loads((DATA / "highlights.json").read_text(encoding="utf-8"))
TOPIC_DEFINITIONS = json.loads((DATA / "topic_definitions.json").read_text(encoding="utf-8"))

def clean(value):
    value = value.strip().strip("{}").replace("{", "").replace("}", "")
    value = value.replace(r"\textendash", "–").replace(r"\textemdash", "—").replace(r"\&", "&")
    return re.sub(r"\s+", " ", value)

def resolve_venue(venue):
    """Resolve a BibTeX name to a venue ID, checking tracks before parents."""
    normalized = clean(venue)
    for group in ("tracks", "venues"):
        for venue_id, entry in VENUES[group].items():
            names = (venue_id, entry["name"], entry["short"])
            if any(normalized.casefold() == name.casefold() for name in names) or any(
                re.search(pattern, normalized, re.I) for pattern in entry["patterns"]
            ):
                return venue_id
    return None

def venue_record(venue_id):
    if venue_id in VENUES["tracks"]:
        track = VENUES["tracks"][venue_id]
        parent = VENUES["venues"][track["parent"]]
        return {**track, "type": parent["type"]}
    if venue_id in VENUES["venues"]:
        return VENUES["venues"][venue_id]
    raise ValueError(f"Unknown venue ID: {venue_id!r}")

def ccf_for_venue(venue_id):
    if not venue_id:
        return None
    track = VENUES["tracks"].get(venue_id)
    rating_id = track["parent"] if track else venue_id
    rating = CCF["venues"].get(rating_id)
    if not rating:
        return None
    result = {"label": rating["label"]}
    if track:
        result["label"] += "†"
        result["source"] = "main-venue"
    elif rating.get("list") == "chinese-journals-2025":
        result["source"] = "chinese-journal-2025"
    return result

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
        source_venue = fields.get("booktitle") or fields.get("journal") or "Manuscript"
        venue_id = override.get("venueId") or resolve_venue(source_venue)
        venue_info = venue_record(venue_id) if venue_id else None
        venue = venue_info["name"] if venue_info else source_venue
        short = venue_info["short"] if venue_info else source_venue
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
        if not venue_id and (re.search(r"\barxiv\b", source_venue, re.I) or source_venue == "Manuscript"):
            continue
        if not venue_id:
            raise ValueError(f"Unknown venue {source_venue!r} for {key}; add it to content/publications/venues.json")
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
            "venueId": venue_id,
            "shortVenue": short,
            "year": override.get("year", int(fields.get("year", "0"))),
            "type": venue_info["type"] if venue_info else ("journal" if match.group(1).lower() == "article" else "conference"),
            "topic": TOPICS.get(key, "other"),
            "url": link["url"],
        }
        if record["topic"] not in TOPIC_DEFINITIONS:
            raise ValueError(f"Unknown topic {record['topic']!r} for {key}; add it to topic_definitions.json")
        ccf = ccf_for_venue(venue_id)
        if ccf:
            record["ccf"] = ccf
        for kind, detail in HIGHLIGHTS.get(key, {}).items():
            if kind not in ("award", "presentation"):
                raise ValueError(f"Unknown highlight type {kind!r} for {key}")
            record[kind] = {**detail, "venue": f"{short} {record['year']}"}
        records.append(record)
    if non_first_author_review:
        print("Confirm whether these non-first-author papers need * before adding them to content/publications/author_metadata.json:")
        print("  " + ", ".join(non_first_author_review))
    return sorted(records, key=lambda pub: (-pub["year"], pub["title"].casefold()))

records = parse(SOURCE.read_text(encoding="utf-8"))
payload = json.dumps(records, ensure_ascii=False, indent=2)
topic_payload = json.dumps(TOPIC_DEFINITIONS, ensure_ascii=False, indent=2)
TARGET.write_text("window.PUBLICATIONS = " + payload + ";\nwindow.PUBLICATION_TOPICS = " + topic_payload + ";\n", encoding="utf-8")
JSON_TARGET.write_text(payload + "\n", encoding="utf-8")
print(f"Wrote {len(records)} publications to {TARGET}")

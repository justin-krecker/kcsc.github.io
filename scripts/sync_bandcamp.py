"""Refresh the KCSC release list from its public Bandcamp catalog."""

import json
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.request import urlopen

CATALOG = "https://kcsynthesizercollective.bandcamp.com/music"
RELEASE_PATH = re.compile(r"/(?:album|track)/[a-zA-Z0-9-]+")
ARTWORK_URL = re.compile(r"https://f[0-9]+\.bcbits\.com/img/a[0-9]+_[0-9]+\.(?:jpg|png)")
ITEM_ID = re.compile(r"(album|track)-([0-9]+)")


class CatalogParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_grid = False
        self.release_path = None
        self.title_parts = None
        self.artwork = None
        self.item_id = None
        self.releases = {}

    def handle_starttag(self, tag, attributes):
        attributes = dict(attributes)
        if tag == "ol" and attributes.get("id") == "music-grid":
            self.in_grid = True
        if not self.in_grid:
            return
        if tag == "li":
            self.item_id = ITEM_ID.fullmatch(attributes.get("data-item-id") or "")
        if tag == "a":
            path = attributes.get("href") or ""
            self.release_path = path if RELEASE_PATH.fullmatch(path) else None
            self.artwork = None
        if tag == "img" and self.release_path:
            for attribute in ("data-src", "src"):
                source = attributes.get(attribute) or ""
                if ARTWORK_URL.fullmatch(source):
                    self.artwork = source
                    break
        if tag == "p" and self.release_path and "title" in attributes.get("class", "").split():
            self.title_parts = []

    def handle_data(self, data):
        if self.title_parts is not None:
            self.title_parts.append(data)

    def handle_endtag(self, tag):
        if tag == "p" and self.title_parts is not None:
            title = " ".join("".join(self.title_parts).split())
            if title:
                release = {
                    "path": self.release_path, "title": title, "artwork": self.artwork,
                }
                if self.item_id and self.release_path.startswith(f"/{self.item_id[1]}/"):
                    release["bandcampId"] = self.item_id[2]
                self.releases.setdefault(self.release_path, release)
            self.title_parts = None
        elif tag == "a":
            self.release_path = None
        elif tag == "li":
            self.item_id = None
        elif tag == "ol":
            self.in_grid = False


def parse_catalog(html):
    parser = CatalogParser()
    parser.feed(html)
    parser.close()
    if not parser.releases:
        raise ValueError("Bandcamp catalog returned no releases; keeping the previous list.")
    return list(parser.releases.values())


if __name__ == "__main__":
    with urlopen(CATALOG, timeout=20) as response:
        releases = parse_catalog(response.read().decode("utf-8"))
    output = Path(__file__).resolve().parent.parent / "data" / "bandcamp-releases.json"
    output.write_text(json.dumps(releases, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

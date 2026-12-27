#!/usr/bin/env python3
"""Check that every /assets/ and /_astro/ reference in HTML exists on disk.

Scans src/srcset/poster/href attributes of all .html files under the given
site directory (srcset entries split on commas, width descriptors dropped,
query strings stripped). Prints each missing path; exit 1 if any missing.

2026-12-27: blog/hero <picture><source srcset> variants under
/_astro/blog-img/ and /assets/image/product/v2/ were only partially fetched
(smallest size only), so browsers picked larger AVIF/WebP variants that 404ed
and showed broken images with no fallback to <img src>.
"""
import os
import re
import sys
import urllib.parse

ATTR = re.compile(r'(?:src|srcset|poster|href)="([^"]+)"')


def main(site):
    refs = set()
    for root, _dirs, files in os.walk(site):
        for name in files:
            if not name.endswith(".html"):
                continue
            with open(os.path.join(root, name), encoding="utf-8", errors="ignore") as fh:
                text = fh.read()
            for match in ATTR.finditer(text):
                for part in match.group(1).split(","):
                    url = part.strip().split(" ")[0]
                    if url.startswith("/assets/") or url.startswith("/_astro/"):
                        refs.add(urllib.parse.unquote(url.split("?")[0].split("#")[0]))
    missing = sorted(r for r in refs if not os.path.isfile(site + r))
    for path in missing:
        print(f"missing {path}")
    print(f"srcset-refs: {len(refs)} missing: {len(missing)}")
    return 1 if missing else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else "site"))

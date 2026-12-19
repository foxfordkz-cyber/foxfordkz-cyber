#!/usr/bin/env python3
"""Offline checks for the profile Markdown. Standard library only, no network.

Run from anywhere:  python3 scripts/check_profile.py [FILE.md ...]
Defaults to every *.md file in the repository root. Exits 1 if a problem is found.

What it checks:
  * local images and links (src, srcset, href, Markdown links) point to files that exist;
  * internal anchors (#heading, OTHER.md#heading) match a heading or an explicit id;
  * no URL uses the old repository name `teamtrustg` (renamed to `teamtrustgate`).
External URLs are not fetched.
"""

import re
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent.parent

FENCE = re.compile(r"^(```|~~~).*?^\1[^\n]*$", re.S | re.M)
INLINE_CODE = re.compile(r"`[^`\n]*`")
MD_LINK = re.compile(r"!?\[(?:[^\[\]]|\[[^\]]*\])*\]\(\s*<?([^)\s>]+)>?(?:\s+\"[^\"]*\")?\s*\)")
HTML_ATTR = re.compile(r"""\b(src|href|srcset)\s*=\s*["']([^"']+)["']""", re.I)
HEADING = re.compile(r"^#{1,6}[ \t]+(.+?)[ \t]*#*[ \t]*$", re.M)
EXPLICIT_ID = re.compile(r"""<a\b[^>]*\b(?:id|name)\s*=\s*["']([^"']+)["']""", re.I)
OLD_NAME = re.compile(r"(?:github\.com|githubusercontent\.com)/foxfordkz-cyber/teamtrustg(?![\w-])", re.I)
EXTERNAL = re.compile(r"^(?:[a-z][a-z0-9+.-]*:|//)", re.I)


def strip_code(text: str) -> str:
    """Blank out fenced and inline code, keeping line numbers."""
    text = FENCE.sub(lambda m: "\n" * m.group(0).count("\n"), text)
    return INLINE_CODE.sub("", text)


def slugify(heading: str) -> str:
    """Approximate GitHub's heading anchors (github-slugger)."""
    heading = re.sub(r"<[^>]+>", "", heading)
    heading = re.sub(r"!?\[([^\]]*)\]\([^)]*\)", r"\1", heading)  # keep link text
    heading = heading.replace("`", "").lower()
    heading = re.sub(r"[^\w\- ]", "", heading)  # drops punctuation and emoji
    return heading.replace(" ", "-")


def anchors_of(path: Path) -> set:
    text = strip_code(path.read_text(encoding="utf-8"))
    seen: dict = {}
    result = set(EXPLICIT_ID.findall(text))
    for raw in HEADING.findall(text):
        slug = slugify(raw)
        count = seen.get(slug, 0)
        seen[slug] = count + 1
        result.add(slug if count == 0 else f"{slug}-{count}")
    return result


def targets(text: str):
    """Yield (line, url) for every link or resource reference outside code."""
    for pattern, group in ((MD_LINK, 1), (HTML_ATTR, 2)):
        for m in pattern.finditer(text):
            line = text.count("\n", 0, m.start()) + 1
            value = m.group(group)
            if pattern is HTML_ATTR and m.group(1).lower() == "srcset":
                for part in value.split(","):
                    if part.strip():
                        yield line, part.strip().split()[0]
            else:
                yield line, value


def check(path: Path, anchor_cache: dict) -> list:
    problems = []
    raw = path.read_text(encoding="utf-8")
    rel = path.relative_to(ROOT) if path.is_relative_to(ROOT) else path

    # The old name is checked on the raw text: it must not appear even in code samples.
    for m in OLD_NAME.finditer(raw):
        line = raw.count("\n", 0, m.start()) + 1
        problems.append(f"{rel}:{line}: old repository name in URL: {m.group(0)} (use teamtrustgate)")

    for line, url in targets(strip_code(raw)):
        url = url.replace("&amp;", "&")
        if EXTERNAL.match(url):
            continue
        parts = urlsplit(url)
        target = path if not parts.path else (path.parent / unquote(parts.path)).resolve()
        if parts.path and not target.exists():
            problems.append(f"{rel}:{line}: missing local file: {url}")
            continue
        if parts.fragment and target.suffix.lower() == ".md" and target.is_file():
            if target not in anchor_cache:
                anchor_cache[target] = anchors_of(target)
            if unquote(parts.fragment).lower() not in anchor_cache[target]:
                problems.append(f"{rel}:{line}: broken anchor: {url}")
    return problems


def main(argv) -> int:
    files = [Path(a).resolve() for a in argv] or sorted(ROOT.glob("*.md"))
    cache: dict = {}
    problems = []
    for f in files:
        if not f.is_file():
            problems.append(f"{f}: file not found")
            continue
        problems += check(f, cache)
    for p in problems:
        print(p)
    names = ", ".join(str(f.relative_to(ROOT)) if f.is_relative_to(ROOT) else str(f) for f in files)
    print(f"checked {names}: {len(problems)} problem(s)")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))

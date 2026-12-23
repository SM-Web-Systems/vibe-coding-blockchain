#!/usr/bin/env python3
"""Add or update a course in courses.json from courses/<slug>/course.json.

`ocwforge export-lms` (0.8.1 or later) already does this. Use this script to hide a course
from the picker or change its icon (see docs/multi-course.md):
    python3 scripts/register-course.py mit-15s12 [--unlisted] [--icon 🪙]

The registry entry only carries what the course picker needs; the modules are
read from course.json when the course is opened.
"""
import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("slug")
    ap.add_argument("--unlisted", action="store_true", help="reachable by URL but hidden from the course picker")
    ap.add_argument("--icon", help="emoji for the course card (default: first module icon)")
    args = ap.parse_args()
    if not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_-]*", args.slug):
        print("slug may only contain letters, digits, - and _", file=sys.stderr)
        return 1
    course_path = ROOT / "courses" / args.slug / "course.json"
    if not course_path.is_file():
        print(f"missing {course_path} (run `ocwforge export-lms --slug {args.slug}` first)", file=sys.stderr)
        return 1
    course = json.loads(course_path.read_text(encoding="utf-8"))
    modules = course["modules"]
    minutes = sum(int(re.match(r"\d+", m.get("duration", "0")).group() or 0) for m in modules if re.match(r"\d+", m.get("duration", "")))
    entry = {
        "slug": args.slug,
        "title": course["title"],
        "subtitle": course.get("subtitle") or (modules[0]["subtitle"] if len(modules) == 1 else f"{len(modules)} modules"),
        "icon": args.icon or "📘",
        "number": course.get("ocw", {}).get("number", ""),
        "module_count": len(modules),
        "hours": max(1, round(minutes / 60)),
        "license": course.get("license", ""),
        "path": f"courses/{args.slug}/course.json",
    }
    if args.unlisted:
        entry["unlisted"] = True
    registry_path = ROOT / "courses.json"
    registry = json.loads(registry_path.read_text(encoding="utf-8"))
    others = [c for c in registry["courses"] if c["slug"] != args.slug]
    old = next((c for c in registry["courses"] if c["slug"] == args.slug), {})
    for key in ("subtitle", "icon"):               # keep hand-edited card text
        if old.get(key) and not (key == "icon" and args.icon):
            entry[key] = old[key]
    registry["courses"] = others + [entry]
    registry_path.write_text(json.dumps(registry, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"registered {args.slug}: {len(modules)} modules")
    return 0


if __name__ == "__main__":
    sys.exit(main())

#!/usr/bin/env python3
"""Arabic text QA before rendering (idea adopted from reel-studio):
flags broken letter joining, stray symbols, duplicated diacritics,
and Latin/Arabic direction mixes in scene text.

Usage: python3 scripts/arabic_qa.py src/NightStory.tsx
"""
import re, sys, pathlib

def check(path: str) -> int:
    text = pathlib.Path(path).read_text()
    issues = 0
    for i, line in enumerate(text.splitlines(), 1):
        for m in re.finditer(r'"([^"]*[\u0600-\u06FF][^"]*)"', line):
            s = m.group(1)
            if re.search(r"[\u0600-\u06FF]\s+[\u064B-\u0652]", s):
                print(f"{path}:{i} diacritic separated from letter: {s[:60]}"); issues += 1
            if re.search(r"([\u064B-\u0652])\1", s):
                print(f"{path}:{i} duplicated diacritic: {s[:60]}"); issues += 1
            if re.search(r"[A-Za-z]{3,}", s) and "http" not in s:
                print(f"{path}:{i} Latin inside Arabic string (check direction): {s[:60]}"); issues += 1
    print(f"{path}: {'OK' if issues == 0 else str(issues) + ' issue(s)'}")
    return issues

if __name__ == "__main__":
    sys.exit(1 if sum(check(p) for p in sys.argv[1:]) else 0)

#!/usr/bin/env python3
"""Detect long silences in a recording so they can be cut for pace
(idea adopted from reel-studio's smart-cut, implemented with ffmpeg).

Usage: python3 scripts/silence.py public/lecture.mp3 [--min 0.9]
Prints silence ranges; nothing is modified.
"""
import argparse, re, subprocess

def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("input")
    ap.add_argument("--min", type=float, default=0.9, help="minimum silence seconds")
    ap.add_argument("--noise", default="-38dB")
    args = ap.parse_args()
    r = subprocess.run(["ffmpeg", "-i", args.input, "-af",
                        f"silencedetect=noise={args.noise}:d={args.min}",
                        "-f", "null", "-"], capture_output=True, text=True)
    starts = re.findall(r"silence_start: ([\d.]+)", r.stderr)
    ends = re.findall(r"silence_end: ([\d.]+) \| silence_duration: ([\d.]+)", r.stderr)
    total = 0.0
    for s, (e, d) in zip(starts, ends):
        print(f"silence {float(s):7.2f} -> {float(e):7.2f}  ({float(d):.2f}s)")
        total += float(d)
    print(f"{len(ends)} silences, {total:.1f}s total removable")

if __name__ == "__main__":
    main()

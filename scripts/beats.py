#!/usr/bin/env python3
"""Detect music beats with librosa so cuts/effects can sync to the rhythm.

Usage: python3 scripts/beats.py public/music/upbeat.mp3
Outputs beats.json next to the input: tempo + beat times in seconds.
"""
import argparse, json, pathlib
import librosa

def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("input")
    args = ap.parse_args()
    y, sr = librosa.load(args.input, sr=22050, mono=True)
    tempo, beat_frames = librosa.beat.beat_track(y=y, sr=sr)
    beats = librosa.frames_to_time(beat_frames, sr=sr)
    result = {"tempo": float(tempo[0]) if hasattr(tempo, "__len__") else float(tempo), "beats": [round(float(b), 3) for b in beats]}
    out = pathlib.Path(args.input).with_name("beats.json")
    out.write_text(json.dumps(result, indent=2))
    print(f"tempo {result['tempo']:.1f} BPM, {len(beats)} beats -> {out}")

if __name__ == "__main__":
    main()

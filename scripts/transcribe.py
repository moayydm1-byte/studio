#!/usr/bin/env python3
"""Free speech-to-text with word timestamps (faster-whisper, runs locally
or on GitHub Actions/Codespaces — no API credits).

Usage:
  python3 scripts/transcribe.py public/clip.mp4 --language ar
Outputs transcript.json next to the input: segments + per-word timings,
ready to paste into the CaptionedClip template.
"""
import argparse, json, pathlib, subprocess, tempfile, wave
import numpy as np
from faster_whisper import WhisperModel

def load_audio(path: str) -> np.ndarray:
    with tempfile.NamedTemporaryFile(suffix=".wav") as tmp:
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", path,
                        "-vn", "-ac", "1", "-ar", "16000", tmp.name], check=True)
        with wave.open(tmp.name) as w:
            frames = w.readframes(w.getnframes())
    return np.frombuffer(frames, dtype=np.int16).astype(np.float32) / 32768

def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("input")
    ap.add_argument("--language", default="ar")
    ap.add_argument("--model", default="small")
    args = ap.parse_args()
    model = WhisperModel(args.model, device="cpu", compute_type="int8")
    segments, _ = model.transcribe(load_audio(args.input), language=args.language,
                                   word_timestamps=True, vad_filter=True)
    result = [{"start": s.start, "end": s.end, "text": s.text.strip(),
               "words": [{"word": w.word.strip(), "start": w.start, "end": w.end}
                         for w in (s.words or [])]} for s in segments]
    out = pathlib.Path(args.input).with_name("transcript.json")
    out.write_text(json.dumps(result, ensure_ascii=False, indent=2))
    for s in result:
        print(f"[{s['start']:.2f}-{s['end']:.2f}] {s['text']}")
    print("wrote", out)

if __name__ == "__main__":
    main()

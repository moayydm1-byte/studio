#!/usr/bin/env python3
"""Free Arabic voiceover with word timings (Microsoft Edge TTS, no API key).

Usage:
  python3 scripts/voiceover.py "نص التعليق هنا" --voice ar-EG-SalmaNeural
Outputs public/voice.mp3 and public/voice.json (word timings in seconds).
Voices: ar-EG-SalmaNeural (female), ar-EG-ShakirNeural (male),
        ar-SA-HamedNeural (male), ar-SA-ZariyahNeural (female)
"""
import argparse, asyncio, json, pathlib
import edge_tts

async def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("text")
    ap.add_argument("--voice", default="ar-EG-ShakirNeural")
    ap.add_argument("--rate", default="-5%")
    args = ap.parse_args()
    out = pathlib.Path("public"); out.mkdir(exist_ok=True)
    communicate = edge_tts.Communicate(args.text, args.voice, rate=args.rate)
    words = []
    with open(out / "voice.mp3", "wb") as audio:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                audio.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                words.append({"word": chunk["text"],
                              "start": chunk["offset"] / 10_000_000,
                              "end": (chunk["offset"] + chunk["duration"]) / 10_000_000})
    (out / "voice.json").write_text(json.dumps(words, ensure_ascii=False, indent=2))
    print(f"wrote public/voice.mp3 and public/voice.json ({len(words)} words)")

if __name__ == "__main__":
    asyncio.run(main())

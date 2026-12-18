# Free tools in this studio

All tools are free/open-source and run locally or on GitHub Actions —
no API keys, no credits.

| Tool | What it does | Command |
|---|---|---|
| `scripts/transcribe.py` | Speech-to-text with word timestamps (faster-whisper) | `python3 scripts/transcribe.py public/clip.mp4` |
| `scripts/voiceover.py` | Arabic voiceover + word timings (Edge TTS) | `python3 scripts/voiceover.py "النص"` |
| `scripts/fetch-assets.sh` | NASA backgrounds, fonts, music library | `bash scripts/fetch-assets.sh` |
| `scripts/batch-render.sh` | Render all compositions at once | `bash scripts/batch-render.sh` |
| Thumbnail template | Still cover image for reels/posts | `npx remotion still src/index.ts Thumbnail out/thumbnail.png` |

Install Python tools: `pip install -r requirements-tools.txt`

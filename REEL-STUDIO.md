# Reel Studio — what we adopt and how

Reference: github.com/mohamedabdou-ai/reel-studio (Apache-2.0).
It targets Windows + Claude Code/Codex, so we do not install it wholesale;
our studio runs on Linux + Remotion + GitHub Actions. We adopt its best
ideas into our own code, with attribution here.

Adopted now:
- Smart silence detection before editing: `scripts/silence.py`
- Arabic text QA before rendering: `scripts/arabic_qa.py`

Adopt next (in order):
1. Caption styles pack (karaoke, moving box, capsule) + kashida stretch on
   the spoken keyword.
2. Reference-reel deconstruction checklist (cuts, on-screen text timing,
   music/beat, SFX) — we already do this by eye; formalize the report.
3. Style fingerprint profile per Page (colors, fonts, caption shape, outro)
   saved once and applied to every video.
4. SFX kit on scene changes (whoosh/pop) at low volume, CC0 sources only,
   never behind Quran/speech.
5. Safe-zone + loudness checks before delivery.

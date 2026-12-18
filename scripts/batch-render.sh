#!/usr/bin/env bash
# Render every composition in one go (locally or on GitHub Actions).
set -euo pipefail
mkdir -p out
for comp in QuranCinematic ServiceExplainer CaptionedClip; do
  echo "== $comp"
  npx remotion render src/index.ts "$comp" "out/$comp.mp4" || echo "skipped $comp"
done
ls -la out

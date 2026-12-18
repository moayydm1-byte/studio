#!/usr/bin/env bash
set -euo pipefail
mkdir -p public/assets public/fonts
dl() { [ -s "$2" ] || curl -sL -o "$2" "$1"; }
dl "https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e000264/GSFC_20171208_Archive_e000264~orig.jpg" public/assets/sun.jpg
dl "https://images-assets.nasa.gov/image/KSC-20240819-PH-JBS01_0022/KSC-20240819-PH-JBS01_0022~large.jpg" public/assets/moon.jpg
dl "https://images-assets.nasa.gov/image/art002e021278/art002e021278~large.jpg" public/assets/earth.jpg
dl "https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e000833/GSFC_20171208_Archive_e000833~orig.jpg" public/assets/galaxy.jpg
dl "https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e000842/GSFC_20171208_Archive_e000842~orig.jpg" public/assets/nebula.jpg
base="https://github.com/google/fonts/raw/main/ofl"
dl "$base/amiri/Amiri-Regular.ttf" public/fonts/Amiri-Regular.ttf
dl "$base/amiri/Amiri-Bold.ttf" public/fonts/Amiri-Bold.ttf
dl "$base/cairo/Cairo%5Bslnt%2Cwght%5D.ttf" public/fonts/Cairo.ttf
dl "$base/inter/Inter%5Bopsz%2Cwght%5D.ttf" public/fonts/Inter.ttf
if [ ! -s public/ambient.mp3 ]; then
  ffmpeg -y -v error -f lavfi -i "aevalsrc=0.09*sin(2*PI*174.61*t)+0.06*sin(2*PI*261.63*t)+0.05*sin(2*PI*349.23*t):s=44100:d=26" \
    -af "afade=t=in:d=2,afade=t=out:st=24:d=2,volume=0.45" public/ambient.mp3
fi
echo "assets ready"

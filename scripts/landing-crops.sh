#!/usr/bin/env bash
# Crops the full-screen landing screenshots (public/landing/*.png, from landing-screenshots.mjs)
# into close-ups without the app header and sidebar: public/landing/crop/*.png.
set -euo pipefail
cd "$(dirname "$0")/../public/landing"
mkdir -p crop
for f in audit-trail documents-details exporter-access exporter-documents exporter-overview share team-roles manufacturer-overview; do
  # Content area only (sidebar is 480px wide, header 120px at 2x), then trim the empty background.
  convert "$f.png" -crop 2400x1680+480+120 +repage -fuzz 2% -trim +repage \
    -bordercolor "$(convert "$f.png" -format '%[pixel:p{2870,1790}]' info:)" -border 48 "crop/$f.png"
done
# Hero: two KPIs and "Needs attention" only, so it stays legible at half width.
convert manufacturer-overview.png -crop 1180x1110+500+320 +repage "crop/hero.png"
identify -format '%f %w %h\n' crop/*.png

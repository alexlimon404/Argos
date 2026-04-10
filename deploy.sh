#!/usr/bin/env bash
set -euo pipefail

VERSION=$(grep -oP '"version":\s*"\K[^"]+' manifest.json)
ARCHIVE="Argos-v${VERSION}.zip"

# Remove old archives
rm -f Argos-v*.zip

# Build new archive
zip -r "$ARCHIVE" manifest.json icons/ src/ LICENSE README.md -x "*.DS_Store"

echo ""
echo "Created $ARCHIVE ($(du -h "$ARCHIVE" | cut -f1))"

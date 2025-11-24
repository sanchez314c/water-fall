#!/bin/bash
set -e
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

echo "=== Running Waterfall from source (macOS) ==="

if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

# Update IMAGES_DIR in server.js and generate-thumbs.js if not configured
if grep -q "/home/user/RAID/Portfolio-Image" server.js 2>/dev/null; then
    echo "Note: IMAGES_DIR is configured for user's path"
    echo "Edit server.js and generate-thumbs.js to use your image folder"
fi

# Generate thumbnails if needed
if [ ! -d "thumbnails" ] || [ -z "$(ls -A thumbnails 2>/dev/null)" ]; then
    echo "Generating thumbnails..."
    npm run thumbs
fi

npm start

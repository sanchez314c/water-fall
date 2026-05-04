#!/bin/bash
set -e
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

echo "=== Running Waterfall from source (Linux) ==="

if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

# Update IMAGES_DIR in server.js and generate-thumbs.js if not configured
if [ -z "$IMAGES_DIR" ]; then
    echo "Note: IMAGES_DIR not set, using default from server.js"
    echo "Set IMAGES_DIR=/path/to/photos to use your own image folder"
fi

# Generate thumbnails if needed
if [ ! -d "thumbnails" ] || [ -z "$(ls -A thumbnails 2>/dev/null)" ]; then
    echo "Generating thumbnails..."
    npm run thumbs
fi

npm start

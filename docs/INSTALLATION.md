# Installation

## Prerequisites

- Node.js (any recent version with CommonJS support)
- npm (comes with Node.js)
- A folder of images to serve

## Setup

1. Clone the repository
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

## Configuration

Set your image folder via environment variable:

```bash
export IMAGES_DIR=/path/to/your/photos
export PORT=7749  # optional, 7749 is default
```

Or edit the default path in `server.js` and `generate-thumbs.js` directly.

Default location: `./images` (relative to project root)

## Generate Thumbnails

Generate thumbnails once (this will take time depending on image count):

```bash
npm run thumbs
```

This creates WebP thumbnails in the `thumbnails/` directory. Existing thumbnails are skipped, so you can run this again after adding new images.

## Run the Server

```bash
npm start
```

Server starts on port 7749. Visit `http://localhost:7749` in your browser.

## Verification

You should see:

- Dark background with masonry grid of photos
- Auto-scroll starts after 2 seconds (desktop)
- Click any photo to open lightbox
- Controls in bottom-right corner (Scroll, Speed)

## Systemd Service (Optional)

To run as a system service:

1. Update paths in `waterfall.service`
2. Copy to `/etc/systemd/system/waterfall.service`
3. Enable and start:
   ```bash
   sudo systemctl enable waterfall
   sudo systemctl start waterfall
   ```

## Cloudflare Tunnel (Optional)

To expose publicly via Cloudflare Tunnel:

1. Add ingress rule to cloudflared config:

   ```yaml
   - hostname: your.domain.com
     service: http://localhost:7749
   ```

2. Restart cloudflared:

   ```bash
   sudo systemctl restart cloudflared
   ```

3. Route DNS:
   ```bash
   cloudflared tunnel route dns <tunnel-name> your.domain.com
   ```

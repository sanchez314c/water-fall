# Quick Start

Get Waterfall running in under 5 minutes.

## 1. Install Dependencies

```bash
npm install
```

## 2. Configure Image Directory

Edit `IMAGES_DIR` in both `server.js` and `generate-thumbs.js`:

```javascript
const IMAGES_DIR = "/path/to/your/images";
```

## 3. Generate Thumbnails

```bash
npm run thumbs
```

## 4. Start Server

```bash
npm start
```

## 5. Open in Browser

Navigate to `http://localhost:7749`

You should see:

- Dark masonry grid of your photos
- Auto-scroll starts after 2 seconds (desktop)
- Click any photo for full-res view

## Done!

Your photo gallery is now running. Share `http://localhost:7749` with anyone on your local network.

## Optional: Public Access

To share your gallery publicly, see [DEPLOYMENT.md](DEPLOYMENT.md) for Cloudflare Tunnel setup.

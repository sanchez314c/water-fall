# Waterfall - AI Assistant Context

## Project Purpose

Waterfall is an edgeless masonry photo gallery that serves images from a local directory as a dark, full-bleed waterfall grid. Designed for sharing portfolio work via a single link.

## Tech Stack

- **Runtime**: Node.js (CommonJS)
- **Server**: Express 5.2.1
- **Image Processing**: Sharp 0.34.5
- **Frontend**: Vanilla HTML/CSS/JS (no build step)
- **Deployment**: systemd service

## Key Files

| File                 | Purpose                                                      |
| -------------------- | ------------------------------------------------------------ |
| `server.js`          | Express server, API endpoints, static serving, image caching |
| `index.html`         | Complete frontend (HTML/CSS/JS inline)                       |
| `generate-thumbs.js` | One-time thumbnail generation script                         |
| `package.json`       | Dependencies and npm scripts                                 |
| `waterfall.service`  | systemd service configuration                                |

## Configuration

**Critical**: Before running, update `IMAGES_DIR` in both `server.js` and `generate-thumbs.js` to point at your image folder.

Current default: `/home/user/RAID/Portfolio-Image`

## Build/Run Commands

```bash
npm install          # Install dependencies
npm run thumbs       # Generate thumbnails (one-time)
npm start            # Start server on port 7749
```

## Architecture

- **Server**: Express serves static files and an API endpoint for image listing
- **Frontend**: Single-page app fetches image list via `/api/images`, renders masonry grid
- **Thumbnails**: Generated once as 800px WebP files, served with 7-day cache
- **Auto-scroll**: Desktop-only, uses requestAnimationFrame loop

## Key Architectural Decisions

- **No build step**: Frontend is vanilla JS in a single HTML file
- **Server-side shuffle**: Images randomized on each API call (5min cache)
- **Lazy loading**: Native `loading="lazy"` for images
- **Touch detection**: Uses `matchMedia('(hover: none) and (pointer: coarse)')`
- **WebP thumbnails**: Smaller size, always .webp extension regardless of source format

## Things to Watch Out For

- **Service file path mismatch**: `waterfall.service` references wrong path, needs update before deployment
- **IMAGES_DIR must exist**: Server crashes on startup if directory doesn't exist
- **Thumbnail folder**: Created automatically if missing
- **Port 7749**: Hardcoded in server.js
- **Cache TTL**: 5 minutes for image list

## Common Tasks

### Add new images

1. Place images in IMAGES_DIR
2. Run `npm run thumbs` to generate thumbnails
3. Server will pick up new images on cache expiry (5min) or restart

### Change port

Edit `PORT` in `server.js` (default: 7749)

### Change image directory

Edit `IMAGES_DIR` in both `server.js` and `generate-thumbs.js`

### Deploy to production

1. Update paths in `waterfall.service`
2. Copy to `/etc/systemd/system/waterfall.service`
3. `sudo systemctl enable waterfall`
4. `sudo systemctl start waterfall`

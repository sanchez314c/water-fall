# Agent Guide - Waterfall

## Entry Points

**Primary Entry Point**: `server.js`

- Express server listening on port 7749
- Serves static files and API endpoints

**Thumbnail Generator**: `generate-thumbs.js`

- Standalone script, run via `npm run thumbs`
- Processes images in batches of 10

## Key Files to Read First

1. `server.js` - Server logic, API structure, caching
2. `index.html` - Complete frontend, all UI behavior
3. `package.json` - Dependencies and scripts
4. `generate-thumbs.js` - Image processing logic

## What NOT to Modify

- **Do NOT change the thumbnail naming scheme**: Always `.webp` regardless of source format
- **Do NOT remove the image cache**: 5-minute TTL prevents filesystem scanning on every request
- **Do NOT hardcode paths**: Keep `IMAGES_DIR` configurable
- **Do NOT remove the fallback in thumbnail generation**: JPEG fallback when WebP fails

## Project-Specific Conventions

### File Organization

- All frontend code in `index.html` (no separate .js/.css files)
- Static file serving via Express `static` middleware
- Thumbnails stored in `thumbnails/` directory

### Code Style

- 2-space indentation
- CommonJS modules (require/module.exports)
- Arrow functions preferred
- Async/await for asynchronous operations

### API Structure

- `/api/images` - GET returns array of `{thumb, full, name}` objects
- `/thumbs/*` - Static WebP thumbnails
- `/photos/*` - Static original images
- `/` - Serves index.html

### Responsive Breakpoints

- Desktop (>1400px): 4 columns
- Tablet (900-1400px): 3 columns
- Mobile (500-900px): 2 columns
- Small mobile (<500px): 1 column, edgeless

## Testing Commands

```bash
# Start server
npm start

# Generate thumbnails
npm run thumbs

# Test API
curl http://localhost:7749/api/images

# Test static serving
curl http://localhost:7749/thumbs/example.webp
```

## Adding Features

### New image formats

Add to `VALID_EXT` Set in both `server.js` and `generate-thumbs.js`

### Change thumbnail size

Edit `THUMB_WIDTH` in `generate-thumbs.js` (default: 800)

### Modify cache duration

Edit `CACHE_TTL` in `server.js` (default: 300000ms = 5min)

### Change auto-scroll behavior

Edit JavaScript in `index.html`:

- Speed values in `speeds` array
- Pause timeout in `interactTimeout` (default: 3000ms)
- Loop threshold in scroll condition (default: 10px from bottom)

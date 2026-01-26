# Development

## Development Environment

No special development environment is required. The project uses vanilla JavaScript with no build step.

## Project Structure

```
water-fall/
├── server.js              # Express server
├── index.html             # Complete frontend
├── generate-thumbs.js     # Thumbnail generator
├── package.json           # Dependencies and scripts
├── waterfall.service      # systemd service file
├── thumbnails/            # Generated WebP thumbnails
└── docs/                  # Documentation
```

## NPM Scripts

| Command          | Purpose                       |
| ---------------- | ----------------------------- |
| `npm start`      | Start the server on port 7749 |
| `npm run thumbs` | Generate thumbnails           |

## Code Style

- 2-space indentation
- Arrow functions preferred
- Async/await for asynchronous operations
- CommonJS modules (require/module.exports)

## Making Changes

### Frontend Changes

All frontend code is in `index.html`. Edit the embedded `<style>` and `<script>` sections.

### Server Changes

Edit `server.js`. Restart the server after changes:

```bash
# Stop with Ctrl+C, then:
npm start
```

### Thumbnail Settings

Edit `generate-thumbs.js`:

- `THUMB_WIDTH`: Thumbnail width in pixels (default: 800)
- `BATCH`: Number of images to process in parallel (default: 10)

Regenerate thumbnails after changing settings:

```bash
rm -rf thumbnails/*
npm run thumbs
```

## Testing

Manual testing is required:

1. **Desktop**: Test auto-scroll, speed controls, lightbox
2. **Mobile**: Test touch scrolling, swipe-to-dismiss, responsive layout
3. **Images**: Test with various formats (JPG, PNG, WebP, GIF)
4. **Performance**: Test with large image counts (100+)

## Debugging

### Server Issues

Check server output for errors. Common issues:

- `IMAGES_DIR` doesn't exist or is unreadable
- Port 7749 already in use
- Sharp installation failed

### Frontend Issues

Open browser DevTools Console:

- Check for JavaScript errors
- Verify `/api/images` returns expected JSON
- Check image URLs are correct

### Thumbnail Issues

If thumbnails fail to generate:

- Check Sharp installation: `npm list sharp`
- Verify source images are valid formats
- Check file permissions on `thumbnails/` directory

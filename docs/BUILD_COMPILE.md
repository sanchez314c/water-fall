# Build / Compile

## No Build Step

Waterfall has no build step. The frontend is vanilla JavaScript embedded in a single HTML file. No compilation, bundling, or transpilation is required.

## Why No Build?

The project intentionally avoids build complexity:

- Vanilla JavaScript is widely supported
- Single HTML file is easy to deploy
- No node_modules needed in production
- Faster iteration during development

## What Gets Built

Only thumbnails are "built" - image files processed by Sharp:

```bash
npm run thumbs
```

This generates WebP thumbnails in the `thumbnails/` directory.

## Production Files

For production deployment, you need:

- `server.js` - Node.js server
- `index.html` - Frontend application
- `package.json` - Dependencies
- `thumbnails/` - Generated thumbnails (optional, will be created on first run if missing)

## Dependencies

Production dependencies are installed via:

```bash
npm install --production
```

This installs Express and Sharp, but not any dev dependencies (there are none in this project).

## Running in Production

```bash
npm start
```

Or via systemd:

```bash
sudo systemctl start waterfall
```

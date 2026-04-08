# Contributing

Thank you for your interest in contributing to Waterfall.

## Development Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Update `IMAGES_DIR` in `server.js` and `generate-thumbs.js` to point at your image folder
4. Generate thumbnails: `npm run thumbs`
5. Start the server: `npm start`
6. Visit `http://localhost:7749`

## Code Conventions

- Use 2-space indentation
- Prefer vanilla JavaScript over frameworks
- Keep the frontend in a single HTML file (no build step)
- Follow existing code style in server.js and generate-thumbs.js
- Mobile-first responsive design

## Testing Changes

- Test on multiple screen sizes (mobile, tablet, desktop)
- Test thumbnail generation with various image formats
- Test auto-scroll behavior on desktop vs touch devices
- Verify lightbox functionality

## Pull Request Process

1. Fork and create a branch
2. Make your changes
3. Test thoroughly
4. Submit a PR with description
5. Reference any related issues

See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) for community guidelines.

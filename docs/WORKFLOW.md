# Workflow

## Development Workflow

### 1. Setup

```bash
git clone <repo>
cd water-fall
npm install
```

### 2. Configure

Edit `IMAGES_DIR` in `server.js` and `generate-thumbs.js`

### 3. Generate Thumbnails

```bash
npm run thumbs
```

### 4. Start Development

```bash
npm start
```

Server runs on `http://localhost:7749`

### 5. Make Changes

- Edit `server.js` for backend changes
- Edit `index.html` for frontend changes
- Restart server after backend changes

### 6. Test

- Open browser to `http://localhost:7749`
- Test on different screen sizes
- Test auto-scroll and lightbox
- Check browser console for errors

## Branching Strategy

This is a simple project with minimal branching needs:

- `main` - Stable, production-ready code
- Feature branches - For larger changes (optional)

## Release Process

1. Update version in `package.json`
2. Add entry to `CHANGELOG.md`
3. Commit changes
4. Tag release: `git tag v1.x.x`
5. Push: `git push origin main --tags`

## CI/CD

No CI/CD is configured. The project is simple enough that manual testing is sufficient.

## Code Review Process

For contributions:

1. Fork the repository
2. Create a branch
3. Make changes
4. Test thoroughly
5. Submit a pull request
6. Review and merge

## Versioning

Semantic versioning is used:

- MAJOR: Breaking changes
- MINOR: New features (backwards compatible)
- PATCH: Bug fixes

Current version: v1.0.1

## Changelog Maintenance

Every change should be documented in `CHANGELOG.md`:

- Date of change
- Version number
- Brief description of changes

## Deployment Workflow

### Local Test

```bash
npm start
# Test in browser
```

### Production Deployment

```bash
# Pull latest changes
git pull

# Restart service
sudo systemctl restart waterfall

# Verify
curl http://localhost:7749/api/images
```

## Hot Fixes

For urgent fixes:

1. Make fix directly on main branch
2. Update CHANGELOG.md
3. Restart service
4. Tag as patch release

## Documentation Updates

When adding features:

1. Update relevant docs in `docs/`
2. Update `CHANGELOG.md`
3. Update `README.md` if user-facing

## Issue Tracking

Issues tracked via GitHub:

- Bug reports
- Feature requests
- Documentation issues

Use the provided issue templates.

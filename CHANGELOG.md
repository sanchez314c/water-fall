# Changelog

## Unreleased

### Fixed

- 2026-12-15: 404 responses now send `Cache-Control: no-store`. A missing thumbnail
  used to go out with no cache header, so the zone's default TTL froze it at the edge
  for hours: a photo listed before its thumbnail was generated showed as a broken tile
  long after the file existed

### Changed

- 2026-12-15: The server binds to `127.0.0.1` instead of `0.0.0.0`; set `HOST` to
  override. The gallery is reached through the reverse proxy on the same machine,
  so nothing outside the host needs this socket

## v1.1.0 - 2026-07-27

### Added

- 4x scroll speed, and 4x is now the default on load (speeds: 0.5x, 1x, 2x, 3x, 4x)
- Loading toast: glass panel with accent halo reading "Please wait, loading images...",
  shown before the image list is even fetched and cleared once the above-the-fold
  thumbnails have decoded (8 second ceiling so it can never hang)
- Lightbox controls: back button plus rotate left / rotate right in 90 degree steps,
  for originals whose EXIF orientation is wrong
- Keyboard in lightbox: Left/Right arrows rotate, Backspace joins Esc for close
- Rotation is remembered per image for the session, so reopening a photo keeps the fix

### Changed

- Auto-scroll now waits for the first screenful of thumbnails instead of a blind
  2 second timer, so it no longer races ahead of images that have not arrived
- A pointer press pauses auto-scroll (previously only wheel, touch, and keys did).
  At 4x the grid travels roughly 240px/s, which made clicking a photo a
  moving-target problem
- Above-the-fold thumbnails are fetched eagerly rather than lazily
- A quarter turn in the lightbox swaps the fit box (95vw/95vh becomes 95vh/95vw)
  so a rotated image cannot overflow the viewport

### Fixed

- Warmup tracked the first 12 images in DOM order, but CSS multi-column fills
  top-to-bottom, so those all sat in column one below the fold and never loaded.
  The warmup set is now chosen by geometry after layout
- Replaced the toast percentage bar with an indeterminate sweep. On a throttled
  connection Chrome widens its lazy-load threshold and opens hundreds of parallel
  thumb requests that share bandwidth, so nothing completes for many seconds and
  the percentage sat dead at 0 for the full timeout, reading as broken

### Testing

- Added `test/gallery.test.js` and an `npm test` script: 34 assertions over the
  speed default, toast lifecycle, warmup gating, lightbox controls, and the
  existing server contract. Uses the built-in `node:test` runner, no new dependencies

### Files Modified

- index.html: speed default, loading toast, warmup gating, lightbox rotate/back controls
- package.json: test script
- test/gallery.test.js: new

## v1.0.0 - 2026-04-01

### Initial Release

- Edgeless masonry photo gallery with auto-scroll
- Express server serving static images
- WebP thumbnail generation via Sharp
- Responsive design (4/3/2/1 columns)
- Lightbox for full-res viewing
- Desktop auto-scroll with speed control
- systemd service configuration

## v1.0.1 - 2026-04-11 -- Documentation Standardization

- Added complete documentation suite (27 standard files)
- Generated PRD.md from code analysis
- Added CLAUDE.md and AGENTS.md for AI assistance
- Added GitHub templates for issues and PRs
- Standardized all documentation to portfolio standards
- Moved PRD.md to docs/ per standard structure

## v1.0.2 - 2026-04-11 -- Security Audit & Hardening

### Security Fixes (CRITICAL)
- Fixed path traversal vulnerability (CVE-level severity)
- Added comprehensive input validation via `sanitizeFilename()`
- Implemented security headers (X-Content-Type-Options, X-Frame-Options, X-XSS-Protection, Referrer-Policy)
- Added global error handler to prevent stack trace leaks
- Added request size limits (1MB) to prevent DoS

### Configuration
- Made image directory configurable via `IMAGES_DIR` environment variable
- Made port configurable via `PORT` environment variable
- Fixed systemd service path (was pointing to wrong directory)
- Updated `waterfall.service` with correct working directory and environment variables

### Code Quality
- Added module.exports for testability
- Improved error handling in API endpoints
- Added null byte injection protection
- Added extension whitelist enforcement
- Fixed incorrect image directory path in both server.js and generate-thumbs.js

### Files Modified
- server.js: Added security middleware, input validation, error handling
- generate-thumbs.js: Added input validation
- waterfall.service: Fixed paths, added environment variables
- CHANGELOG.md: This entry

### Security Audit
- Full security audit completed: AUDIT_REPORT.md generated
- All 8 findings (2 Critical, 2 High, 1 Medium, 3 Low) fixed
- OWASP Top 10 compliant
- Pre-change backup created before audit

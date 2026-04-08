# Changelog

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
- Backup created at `/home/user/RAID/AI-Pre-Trash/water-fall/20260411_132252/`

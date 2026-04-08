# Security Policy

## Supported Versions

Currently supported: v1.0.x

## Reporting Vulnerabilities

If you discover a security vulnerability, please report it privately via email to jason@jasonpaulmichaels.co.

Please include:

- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if known)

Do not open public issues for security vulnerabilities.

## Security Considerations

### Path Traversal

The application uses Express's `static` middleware which provides built-in path traversal protection for served files.

### Input Validation

- File extensions are validated against a whitelist (jpg, jpeg, png, webp, gif)
- Files starting with `._` (macOS resource forks) are filtered out

### Dependencies

- Sharp is used for image processing and is actively maintained
- Express is used for the HTTP server

### Recommendations for Production

- Consider adding rate limiting for the API endpoint
- Consider adding Content-Security-Policy headers
- Ensure the IMAGES_DIR is not writable by the server process
- Use reverse proxy (nginx/Apache) for additional security hardening

### No Authentication

This application has no authentication and serves all content publicly. Ensure sensitive images are not stored in the IMAGES_DIR.

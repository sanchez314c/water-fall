# TODO

## Known Issues

### Service File Path Mismatch

`waterfall.service` references wrong path (`portfolio-photos` instead of actual location). Needs update before deployment.

### No Directory Recursion

Only scans top level of `IMAGES_DIR`. Subfolders are ignored.

### No Error Handling

Server has minimal error handling. Filesystem errors or missing images could cause crashes.

## Planned Features

### Upload Functionality

Allow uploading images via web interface instead of manual file placement.

### Album/Collection Support

Organize images into albums or collections with separate views.

### Image Metadata

Add titles, descriptions, and tags to images.

### Search/Filter

Filter by tag, date, or filename.

### Slideshow Mode

Automatic slideshow with keyboard navigation.

### Zoom/Pan

Add zoom and pan functionality in lightbox for high-res images.

### Share Links

Generate shareable links for individual images.

## Technical Debt

### Add Error Handling

- Graceful handling of missing images
- Error responses for API failures
- Client-side error display

### Add Tests

- Unit tests for image processing
- Integration tests for API
- End-to-end tests for frontend

### Add Linting

- ESLint for JavaScript
- Prettier for code formatting

### Add Logging

- Structured logging for server
- Request logging
- Error logging with stack traces

### Add Monitoring

- Health check endpoint
- Metrics (request count, image count, etc.)
- Performance monitoring

### Security Hardening

- Rate limiting on API endpoint
- Content-Security-Policy headers
- Input sanitization validation
- CORS configuration

## Nice-to-Have

### EXIF Support

Preserve or display EXIF data (camera, settings, date).

### Image Editing

Basic crop/rotate functionality.

### Video Support

Add video file support alongside images.

### Dark/Light Mode

Toggle between dark and light themes.

### Customizable Themes

Allow customization of colors, spacing, etc.

### Keyboard Shortcuts

Full keyboard navigation (arrow keys, shortcuts, etc.).

### Touch Gestures

More touch gestures (pinch to zoom, swipe to next/prev).

## Low Priority

### Multi-Language Support

Internationalization for interface text.

### Offline Support

Service worker for offline capability.

### PWA

Progressive Web App features (install to home screen).

### Comments

Allow comments on images (would require backend storage).

### Social Sharing

Share to social media directly from interface.

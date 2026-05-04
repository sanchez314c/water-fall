# API Reference

## Endpoints

### GET /api/images

Returns a list of all images with thumbnail and full-res URLs.

**Response**:

```json
[
  {
    "thumb": "/thumbs/example.webp",
    "full": "/photos/example.jpg",
    "name": "example.jpg"
  }
]
```

**Fields**:

- `thumb`: URL to 800px WebP thumbnail
- `full`: URL to full-resolution original image
- `name`: Original filename

**Caching**:

- Server-side: Image list cached for 5 minutes
- Client-side: No cache headers (fetches fresh on page load)

**Behavior**:

- Images are shuffled randomly on each cache refresh
- Only valid image extensions are included (.jpg, .jpeg, .png, .webp, .gif)
- Files starting with `._` are filtered out

### GET /thumbs/\*

Serves WebP thumbnail files.

**Cache Headers**:

```
Cache-Control: max-age=604800, immutable
```

Thumbnails are cached for 7 days by browsers.

### GET /photos/\*

Serves full-resolution original images.

**Cache Headers**:

```
Cache-Control: max-age=604800, immutable
```

Original images are cached for 7 days by browsers.

### GET /

Serves the single-page application (`index.html`).

## Error Handling

- **403**: Invalid filename (path traversal attempt, invalid extension, null bytes)
- **404**: File not found (image doesn't exist)
- **500**: Server error (filesystem failure, unhandled exception)

All endpoints validate filenames via `sanitizeFilename()` before serving. Security headers (X-Content-Type-Options, X-Frame-Options, X-XSS-Protection, Referrer-Policy) are set on every response. Request body limit is 1MB.

## URL Encoding

Image URLs are URL-encoded to handle spaces and special characters in filenames:

```
/photos/my%20photo.jpg
/thumbs/my%20photo.webp
```

Browsers handle this automatically when fetching.

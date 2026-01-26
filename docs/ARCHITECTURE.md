# Architecture

## System Overview

Waterfall is a monolithic static file server with a single-page frontend. The architecture is intentionally simple: Express serves static images and an API endpoint, while the frontend handles all presentation logic in vanilla JavaScript.

```
┌─────────────┐
│   Browser   │
│  (SPA UI)   │
└──────┬──────┘
       │ HTTP
       ▼
┌─────────────────────────────────────┐
│         Express Server              │
│  ┌──────────────────────────────┐  │
│  │  /api/images (cached list)   │  │
│  │  /thumbs (static WebP)       │  │
│  │  /photos (static originals)  │  │
│  │  / (index.html)              │  │
│  └──────────────────────────────┘  │
│                                     │
│  Image Cache (5min TTL, shuffled)  │
└──────┬──────────────────────────────┘
       │
       ▼
┌─────────────────────┐    ┌──────────────────┐
│  IMAGES_DIR         │    │  THUMBS_DIR      │
│  (Original photos)  │    │  (WebP thumbs)   │
│  External folder    │    │  Generated once  │
└─────────────────────┘    └──────────────────┘
```

## Components

### Server (`server.js`)

**Responsibilities**:

- Serve index.html at root path
- Provide `/api/images` endpoint with cached, shuffled image list
- Serve static thumbnails from `thumbnails/` directory
- Serve static original images from `IMAGES_DIR`
- Cache image list for 5 minutes

**Key Functions**:

- `getImages()` - Returns cached or fresh image list, shuffled
- Express middleware for static file serving with 7-day cache

### Frontend (`index.html`)

**Responsibilities**:

- Fetch image list from API
- Render masonry grid with lazy loading
- Implement auto-scroll (desktop only)
- Handle lightbox for full-res viewing
- Respond to touch gestures (mobile)

**Key Features**:

- IntersectionObserver for fade-in animations
- requestAnimationFrame loop for smooth auto-scroll
- Touch device detection via `matchMedia`
- Swipe-down gesture to dismiss lightbox

### Thumbnail Generator (`generate-thumbs.js`)

**Responsibilities**:

- Scan `IMAGES_DIR` for images
- Generate 800px-wide WebP thumbnails
- Skip existing thumbnails (idempotent)
- Process in batches of 10 for memory efficiency

**Error Handling**:

- If WebP conversion fails, falls back to JPEG
- Logs failures and continues processing

## Data Flow

1. **Initial Load**:
   - Browser requests `/` → server serves `index.html`
   - Browser executes JavaScript, fetches `/api/images`
   - Server scans `IMAGES_DIR`, shuffles results, returns list
   - Browser renders grid using thumbnail URLs

2. **Image Display**:
   - Images load lazily as they enter viewport
   - IntersectionObserver triggers fade-in animation

3. **User Interaction**:
   - Click image → lightbox opens with full-res URL
   - Auto-scroll pauses on user scroll/touch/keyboard
   - Resume after 3 seconds of inactivity

4. **Cache Refresh**:
   - Image list cache expires after 5 minutes
   - Next API request rescans directory and re-shuffles

## Design Decisions

### Single HTML File

All frontend code (HTML/CSS/JS) is inline in `index.html`. This eliminates build complexity and makes the application easy to deploy.

### Server-Side Shuffle

Images are shuffled on the server, not the client. This ensures everyone sees a different order on each page load, but the order is consistent during a session.

### WebP Thumbnails

All thumbnails are converted to WebP format regardless of source format. This simplifies the frontend (single format to handle) and provides smaller file sizes.

### Auto-Scroll Desktop Only

Auto-scroll is disabled on touch devices where natural swipe scrolling is preferred. Detection uses `matchMedia('(hover: none) and (pointer: coarse)')`.

### No Framework

Vanilla JavaScript is used throughout. This keeps the application lightweight and easy to understand.

## Dependencies

- **Express** (v5.2.1): HTTP server and static file serving
- **Sharp** (v0.34.5): High-performance image processing

## Configuration

Key configuration values:

- `PORT`: 7749 (hardcoded in `server.js`)
- `IMAGES_DIR`: Path to source images (must be configured)
- `THUMBS_DIR`: `./thumbnails` (relative to project root)
- `CACHE_TTL`: 300000ms (5 minutes)
- `THUMB_WIDTH`: 800px

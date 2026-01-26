# Technology Stack

## Core Technologies

| Technology | Version   | Purpose                             |
| ---------- | --------- | ----------------------------------- |
| Node.js    | (runtime) | Server runtime environment          |
| Express    | ^5.2.1    | HTTP server and static file serving |
| Sharp      | ^0.34.5   | High-performance image processing   |

## Frontend

| Technology                | Version | Purpose                             |
| ------------------------- | ------- | ----------------------------------- |
| HTML5                     | -       | Structure                           |
| CSS3                      | -       | Styling (inline in index.html)      |
| Vanilla JavaScript        | ES6+    | All frontend logic                  |
| Intersection Observer API | -       | Lazy loading and fade-in animations |
| requestAnimationFrame     | -       | Smooth auto-scroll                  |

## Why These Choices?

### Express

- Minimal and fast
- Built-in static file serving
- Simple API for our needs
- Widely supported

### Sharp

- Fastest image processing library for Node.js
- WebP support
- Memory-efficient
- Active maintenance

### Vanilla JavaScript

- No build step required
- Fast iteration
- Easy to understand
- Good performance for our use case

### No Framework

- Keep it simple
- Single HTML file deployment
- No compilation needed
- Works everywhere

## System Requirements

### Runtime

- Node.js (any recent version)
- npm (comes with Node.js)

### Operating System

- Linux (primary target)
- macOS (development)
- Windows (development)

### Hardware

- RAM: ~100MB for runtime
- Disk: Thumbnails ~10-20% of original size
- CPU: Minimal (scales with image count)

### Network

- Port 7749 (configurable)
- Optional: Cloudflare Tunnel for HTTPS

## Development Tools

No development tools are required. The project uses:

- No transpiler (Babel)
- No bundler (webpack, rollup)
- No linter (ESLint, Prettier) - though you could add them
- No test framework - manual testing

## Deployment Stack

| Component       | Technology                  |
| --------------- | --------------------------- |
| Process Manager | systemd                     |
| Reverse Proxy   | Optional: nginx             |
| HTTPS           | Optional: Cloudflare Tunnel |
| Hosting         | Any VPS or bare metal       |

## Dependencies

### Production Dependencies

```json
{
  "express": "^5.2.1",
  "sharp": "^0.34.5"
}
```

### Dev Dependencies

None.

## External Services

None. The application is fully self-contained.

const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 7749;
// Loopback by default: the public path is the reverse proxy (tunnel), not this socket.
const HOST = process.env.HOST || "127.0.0.1";
const IMAGES_DIR = process.env.IMAGES_DIR || "./images";
const THUMBS_DIR = path.join(__dirname, "thumbnails");
const VALID_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self'");
  next();
});

// Validate and sanitize filename
function sanitizeFilename(name) {
  if (!name || typeof name !== 'string') {
    return null;
  }
  // Remove any path components
  const baseName = path.basename(name);
  // Reject if contains null bytes or path separators
  if (baseName !== name || baseName.includes('\0') || baseName.includes('/') || baseName.includes('\\')) {
    return null;
  }
  // Validate extension
  const ext = path.extname(baseName).toLowerCase();
  if (!VALID_EXT.has(ext)) {
    return null;
  }
  return baseName;
}

// Cache the image list (refresh every 5 min)
let imageCache = null;
let cacheTime = 0;
const CACHE_TTL = 5 * 60 * 1000;

function getImages() {
  const now = Date.now();
  if (imageCache && now - cacheTime < CACHE_TTL) {return imageCache;}

  const files = fs
    .readdirSync(IMAGES_DIR)
    .filter((f) => {
      const sanitized = sanitizeFilename(f);
      return sanitized && !f.startsWith("._");
    })
    .sort(() => Math.random() - 0.5); // shuffle for variety

  imageCache = files;
  cacheTime = now;
  return files;
}

// API: list all images
app.get("/api/images", (req, res) => {
  try {
    const images = getImages();
    const safeImages = images
      .map((name) => {
        const sanitizedName = sanitizeFilename(name);
        if (!sanitizedName) {return null;}

        // Thumbnails are .webp regardless of original format
        const thumbName = path.parse(sanitizedName).name + ".webp";
        return {
          thumb: `/thumbs/${encodeURIComponent(thumbName)}`,
          full: `/photos/${encodeURIComponent(sanitizedName)}`,
          name: sanitizedName,
        };
      })
      .filter(Boolean); // Remove nulls

    res.json(safeImages);
  } catch (err) {
    console.error('Error serving images:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Serve thumbnails with security wrapper
app.use("/thumbs", (req, res, next) => {
  const filename = path.basename(req.path);
  const sanitized = sanitizeFilename(filename);

  if (!sanitized || filename !== sanitized) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  const ext = path.extname(sanitized).toLowerCase();
  if (ext !== '.webp') {
    return res.status(403).json({ error: 'Invalid file type' });
  }

  express.static(THUMBS_DIR, {
    maxAge: "7d",
    immutable: true,
  })(req, res, next);
});

// Serve full-res originals with security wrapper
app.use("/photos", (req, res, next) => {
  const filename = path.basename(req.path);
  const sanitized = sanitizeFilename(filename);

  if (!sanitized || filename !== sanitized) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  express.static(IMAGES_DIR, {
    maxAge: "7d",
    immutable: true,
  })(req, res, next);
});

// Serve the single HTML page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Unknown paths: a miss must never be cached. The zone applies a default TTL to
// header-less responses, so without this a thumb that 404s once (listed before
// generate-thumbs.js runs) is frozen as a broken tile at the edge for hours.
app.use((req, res) => {
  res.set("Cache-Control", "no-store");
  res.status(404).json({ error: "Not found" });
});

// Error handler
app.use((err, _req, res, _next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

if (require.main === module) {
  if (!fs.existsSync(IMAGES_DIR)) {
    console.error(`IMAGES_DIR does not exist: ${IMAGES_DIR}`);
    console.error('Set IMAGES_DIR env var to a valid image directory');
    process.exit(1);
  }
  app.listen(PORT, HOST, () => {
    console.log(`Portfolio Photos running on http://${HOST}:${PORT}`);
  });
}

module.exports = app;

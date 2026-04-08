const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 7749;
const IMAGES_DIR = process.env.IMAGES_DIR || "/home/user/RAID/Media/Portfolio-Image";
const THUMBS_DIR = path.join(__dirname, "thumbnails");
const VALID_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);

// Security middleware
app.use(express.json({ limit: '1mb' }));
app.use((req, res, next) => {
  // Security headers
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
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
        if (!sanitizedName) return null;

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

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Only listen if run directly
if (require.main === module) {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Portfolio Photos running on http://0.0.0.0:${PORT}`);
  });
}

module.exports = app;

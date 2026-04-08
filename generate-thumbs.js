const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const IMAGES_DIR = process.env.IMAGES_DIR || "/home/user/RAID/Media/Portfolio-Image";
const THUMBS_DIR = path.join(__dirname, "thumbnails");
const THUMB_WIDTH = 800;
const VALID_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);

// Validate and sanitize filename
function sanitizeFilename(name) {
  if (!name || typeof name !== 'string') {
    return null;
  }
  const baseName = path.basename(name);
  if (baseName !== name || baseName.includes('\0') || baseName.includes('/') || baseName.includes('\\')) {
    return null;
  }
  const ext = path.extname(baseName).toLowerCase();
  if (!VALID_EXT.has(ext)) {
    return null;
  }
  return baseName;
}

async function generate() {
  if (!fs.existsSync(THUMBS_DIR)) {fs.mkdirSync(THUMBS_DIR, { recursive: true });}

  const files = fs
    .readdirSync(IMAGES_DIR)
    .filter((f) => {
      const sanitized = sanitizeFilename(f);
      return sanitized && !f.startsWith("._");
    });

  console.log(`Found ${files.length} images. Generating thumbnails...`);

  let done = 0;
  let skipped = 0;
  let failed = 0;

  // Process in batches of 10 for memory efficiency
  const BATCH = 10;
  for (let i = 0; i < files.length; i += BATCH) {
    const batch = files.slice(i, i + BATCH);
    await Promise.all(
      batch.map(async (file) => {
        const sanitizedFile = sanitizeFilename(file);
        if (!sanitizedFile) {
          failed++;
          return;
        }

        const src = path.join(IMAGES_DIR, sanitizedFile);
        // Output as .webp for smaller size
        const baseName = path.parse(sanitizedFile).name + ".webp";
        const dest = path.join(THUMBS_DIR, baseName);

        if (fs.existsSync(dest)) {
          skipped++;
          return;
        }

        try {
          await sharp(src)
            .resize(THUMB_WIDTH, null, { withoutEnlargement: true })
            .webp({ quality: 82 })
            .toFile(dest);
          done++;
        } catch (err) {
          console.error(`  FAIL: ${sanitizedFile} — ${err.message}`);
          // Fallback: copy as-is if sharp can't process
          try {
            const jpgDest = path.join(THUMBS_DIR, sanitizedFile);
            await sharp(src)
              .resize(THUMB_WIDTH, null, { withoutEnlargement: true })
              .toFile(jpgDest);
            done++;
          } catch {
            failed++;
          }
        }
      }),
    );
    process.stdout.write(`\r  ${done + skipped}/${files.length} processed`);
  }

  console.log(
    `\nDone: ${done} generated, ${skipped} skipped, ${failed} failed`,
  );
}

generate();

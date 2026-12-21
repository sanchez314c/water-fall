const { test, describe } = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");

// Pull the client script out once so assertions can't accidentally match CSS or markup.
const script = html.slice(html.indexOf("<script>"), html.lastIndexOf("</script>"));

describe("scroll speed", () => {
  test("offers 4x as the top speed", () => {
    const match = script.match(/const speeds\s*=\s*\[([^\]]+)\]/);
    assert.ok(match, "speeds array not found");
    const speeds = match[1].split(",").map((s) => Number(s.trim()));
    assert.deepStrictEqual(speeds, [0.5, 1, 2, 3, 4]);
  });

  test("defaults to 4x, not 1x", () => {
    const idxMatch = script.match(/let speedIdx\s*=\s*(\d+)/);
    assert.ok(idxMatch, "speedIdx not found");
    const speedsMatch = script.match(/const speeds\s*=\s*\[([^\]]+)\]/);
    const speeds = speedsMatch[1].split(",").map((s) => Number(s.trim()));
    const defaultSpeed = speeds[Number(idxMatch[1])];
    assert.strictEqual(defaultSpeed, 4, `default speed resolved to ${defaultSpeed}x`);
  });

  test("initial scrollSpeed is derived from the speeds array, not hardcoded", () => {
    assert.match(script, /let scrollSpeed\s*=\s*speeds\[speedIdx\]/);
  });

  test("speed button label reflects the default on load, not only after a click", () => {
    const label = script.search(/btnSpeed\.textContent\s*=\s*(scrollSpeed|speeds\[speedIdx\])\s*\+\s*"x"/);
    const clickHandler = script.indexOf("btnSpeed.addEventListener");
    assert.ok(label !== -1, "button label is never set from the speed value");
    assert.ok(
      label < clickHandler,
      "label is only set inside the click handler, so the button lies about the default on first paint",
    );
  });

  test("cycling wraps through every speed including 4x", () => {
    assert.match(script, /speedIdx\s*=\s*\(speedIdx\s*\+\s*1\)\s*%\s*speeds\.length/);
  });
});

describe("loading toast", () => {
  test("toast element and progress bar exist in markup", () => {
    assert.match(html, /id="toast"/);
    assert.match(html, /id="toast-msg"/);
    assert.match(html, /id="toast-fill"/);
  });

  test("copy tells the visitor to wait for images", () => {
    const msg = html.match(/id="toast-msg"[^>]*>([^<]+)</);
    assert.ok(msg, "toast message text not found");
    assert.match(msg[1], /please wait/i);
    assert.match(msg[1], /loading images/i);
  });

  test("toast is styled as a glass panel with an accent halo", () => {
    const css = html.slice(html.indexOf("<style>"), html.indexOf("</style>"));
    const block = css.slice(css.indexOf("#toast {"), css.indexOf("#toast-bar"));
    assert.match(block, /backdrop-filter/);
    assert.match(block, /box-shadow/);
    assert.match(block, /rgba\(0,\s*229,\s*255/);
  });

  test("toast shows before the image list is fetched", () => {
    assert.ok(
      script.indexOf("showToast()") < script.indexOf('fetch("/api/images")'),
      "showToast must run before the fetch so the message is up during the wait",
    );
  });

  test("toast clears when the first images finish decoding", () => {
    assert.match(script, /addEventListener\("load", warmupProgress/);
    assert.match(script, /addEventListener\("error", warmupProgress/);
    assert.match(script, /function settleWarmup/);
    assert.match(script, /hideToast\(\)/);
  });

  test("warmup tracks images above the fold, not the first N in DOM order", () => {
    // CSS multi-column fills top-to-bottom, so DOM order is not screen order:
    // the first 12 children all live in column 1, mostly below the fold.
    assert.match(script, /getBoundingClientRect\(\)/);
    assert.match(script, /window\.innerHeight/);
  });

  test("the warmup set is fetched eagerly so its load events can actually fire", () => {
    assert.match(script, /loading\s*=\s*"eager"/);
  });

  test("cached images count immediately since load never fires for them", () => {
    assert.match(script, /\.complete/);
  });

  test("warmup set is capped so a tall viewport cannot wait on hundreds of images", () => {
    const cap = script.match(/const WARMUP_MAX\s*=\s*(\d+)/);
    assert.ok(cap, "WARMUP_MAX not found");
    assert.ok(Number(cap[1]) > 0 && Number(cap[1]) <= 40, "cap must be small");
    assert.match(script, /\.slice\(0, WARMUP_MAX\)/);
  });

  test("toast can never hang forever", () => {
    assert.match(script, /setTimeout\(settleWarmup, WARMUP_TIMEOUT\)/);
    const t = script.match(/const WARMUP_TIMEOUT\s*=\s*(\d+)/);
    assert.ok(t, "WARMUP_TIMEOUT not found");
    assert.ok(Number(t[1]) > 0 && Number(t[1]) <= 10000, "ceiling must sit inside the observed 5-10s wait");
  });

  test("activity bar is indeterminate, never a percentage that can sit dead at 0", () => {
    // On a slow link Chrome opens hundreds of parallel thumb requests that share
    // bandwidth, so nothing completes for many seconds. A percentage would read as
    // broken; an animated sweep reads as working.
    const css = html.slice(html.indexOf("<style>"), html.indexOf("</style>"));
    const block = css.slice(css.indexOf("#toast-fill"));
    assert.match(block.slice(0, 400), /animation:\s*sweep/);
    assert.match(css, /@keyframes sweep/);
    assert.doesNotMatch(script, /toastFill\.style\.width/);
  });

  test("an empty gallery settles instead of stalling the toast", () => {
    assert.match(script, /warmupTotal === 0/);
  });

  test("settling is idempotent so a late timeout cannot restart scrolling", () => {
    assert.match(script, /if \(warmupSettled\) \{ return; \}/);
  });
});

describe("auto-scroll gating", () => {
  test("auto-scroll waits for the warmup instead of a blind timer", () => {
    assert.doesNotMatch(script, /setTimeout\(\(\)\s*=>\s*\{[^}]*startAutoScroll[^}]*\},\s*2000\)/);
    const settle = script.slice(script.indexOf("function settleWarmup"));
    assert.match(settle.slice(0, 400), /startAutoScroll\(\)/);
  });

  test("a pointer press pauses the scroll so a moving tile can be clicked", () => {
    // At 4x the grid travels ~240px/s. Without a pause on press, aiming at a photo
    // is a moving-target problem: wheel/touch/keys paused it, a mouse never did.
    assert.match(script, /addEventListener\("pointerdown", onUserInteract/);
  });

  test("touch devices still opt out of auto-scroll", () => {
    assert.match(script, /if \(isTouchDevice\) \{ autoScroll = false; \}/);
    const settle = script.slice(script.indexOf("function settleWarmup"));
    assert.match(settle.slice(0, 400), /if \(autoScroll\)/);
  });
});

describe("lightbox controls", () => {
  test("back button and both rotate buttons exist", () => {
    assert.match(html, /id="lb-back"/);
    assert.match(html, /id="lb-rotate-ccw"/);
    assert.match(html, /id="lb-rotate-cw"/);
  });

  test("back button reads as a way out, not a mystery glyph", () => {
    const back = html.match(/id="lb-back"[^>]*>([^<]*)</);
    assert.ok(back, "back button text not found");
    assert.match(back[1], /back/i);
  });

  test("rotate buttons turn the image in 90 degree steps both ways", () => {
    assert.match(script, /rotateBy\(-90\)/);
    assert.match(script, /rotateBy\(90\)/);
    assert.match(script, /function rotateBy/);
  });

  test("rotation is normalised so it never runs away past a full turn", () => {
    assert.match(script, /%\s*360/);
  });

  test("rotation is applied as a CSS transform on the lightbox image", () => {
    assert.match(script, /lbImg\.style\.transform\s*=\s*"rotate\(/);
  });

  test("a quarter turn swaps the fit box so the image cannot overflow the viewport", () => {
    // rotate() does not change layout box, so a 90/270 turn must trade vw for vh.
    assert.match(script, /(90|270)/);
    assert.match(script, /maxWidth/);
    assert.match(script, /maxHeight/);
  });

  test("back button closes the lightbox", () => {
    const handler = script.slice(script.indexOf('btnBack.addEventListener'));
    assert.match(handler.slice(0, 200), /closeLightbox\(\)/);
  });

  test("control clicks do not fall through to the backdrop close handler", () => {
    // The backdrop closes on any click, so every control must stop propagation
    // or rotating would slam the lightbox shut.
    const controls = script.slice(script.indexOf("lbControls"));
    assert.match(controls, /stopPropagation\(\)/);
  });

  test("each image opens at its own last-set rotation, not the previous image's", () => {
    const open = script.slice(script.indexOf("function openLightbox"), script.indexOf("function closeLightbox"));
    assert.match(open, /currentSrc\s*=\s*src/, "open must record which image is showing");
    assert.match(open, /applyRotation\(\)/, "open must apply that image's stored rotation");
    const apply = script.slice(script.indexOf("function applyRotation"), script.indexOf("function rotateBy"));
    assert.match(apply, /rotations\[currentSrc\]/, "rotation must be looked up per image");
  });

  test("arrow keys rotate while the lightbox is open", () => {
    assert.match(script, /ArrowLeft/);
    assert.match(script, /ArrowRight/);
  });

  test("rotation state persists per image so a fix is not lost on reopen", () => {
    assert.match(script, /rotations\[|rotations\.set|rotations\.get/);
  });
});

describe("server contract (regression guard)", () => {
  const server = fs.readFileSync(path.join(ROOT, "server.js"), "utf8");

  test("still serves the image list, thumbs, and originals", () => {
    assert.match(server, /app\.get\("\/api\/images"/);
    assert.match(server, /app\.use\("\/thumbs"/);
    assert.match(server, /app\.use\("\/photos"/);
  });

  test("still rejects traversal and non-image extensions", () => {
    assert.match(server, /function sanitizeFilename/);
    assert.match(server, /VALID_EXT\.has\(ext\)/);
  });
});

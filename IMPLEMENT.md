# IMPLEMENT — waterfall gallery

Audit trail from conversation to code. Newest first.

## 2026-07-27 — service restore, 4x default, loading toast, lightbox rotate

### Context

`photos.jasonpaulmichaels.co` had been dark since the July retirement. User asked to find
and restore it, then asked for three changes to the gallery itself.

### Discussed and decided

| Ask | Decision | Status |
|---|---|---|
| Find the lost portfolio gallery | It was `photos`, not `portfolio` or `images`. App, images, and DNS all intact; only the thumbnail cache, systemd unit, and tunnel ingress rule were missing | DONE |
| Get it running again | Regenerated 1,271 thumbnails, installed `waterfall.service` on :7749, added tunnel ingress | DONE |
| Add 4x scroll speed, make it the default | `speeds` extended to `[0.5, 1, 2, 3, 4]`, `speedIdx` defaults to the 4x slot, button label set at init instead of only on click | DONE |
| Toast on load saying images are still coming | Glass toast with accent halo, "Please wait, loading images...", shown before the fetch, cleared when the above-fold thumbs decode, 8s ceiling | DONE |
| Rotate buttons and a back button in single-image view | `#lb-back`, `#lb-rotate-ccw`, `#lb-rotate-cw` in a lightbox control bar, plus arrow-key rotation and Backspace-to-close | DONE |

### Not asked for, done anyway, and why

- **Auto-scroll now waits for the warmup instead of a blind 2s timer.** Directly serves the
  same intent as the toast: at 4x a blind timer launches the page past images that have not
  arrived.
- **Pointer press pauses auto-scroll.** The 4x default made photos a moving target. Only
  wheel, touch, and keydown paused scrolling before, so a mouse user could not reliably click
  a tile. Found when Playwright itself could not click one ("element is not stable").

### Defects found during verification

1. **Warmup watched the wrong images.** Registered load listeners on the first 12 images in
   DOM order, but CSS multi-column fills top-to-bottom, so all 12 sat in column one, mostly
   below the fold, where `loading="lazy"` meant they were never fetched. Toast fell through to
   its timeout every time. Fixed by selecting the warmup set with `getBoundingClientRect()`
   after layout and forcing those to fetch eagerly.
2. **Percentage bar sat dead at 0%.** On a throttled connection Chrome widens its lazy-load
   distance threshold and opens hundreds of parallel thumbnail requests that share bandwidth,
   so none complete for many seconds. A 0% bar reads as broken. Replaced with an indeterminate
   sweep animation, and pulled the ceiling from 12s to 8s to match the observed 5-10s wait.

### Verification

- `npm test`: 34 assertions, all green. Covers speed default, toast lifecycle, warmup
  geometry, eager fetch, cached-image handling, idempotent settle, lightbox controls,
  rotation normalisation and fit-box swap, and the existing server contract.
- Live browser probes against the public URL:
  - Toast: appears at 51ms with the right copy, clears in under 1s warm, holds ~8s on a
    400KB/s throttled cold load, and auto-scroll does not start until it clears.
  - Speed: button reads `4x` on first paint; measured 332px of travel in the first second.
  - Lightbox: rotate CW 0 to 90 to 180, CCW back to 90, ArrowLeft to 0. Fit box swaps to
    `95vh / 95vw` on quarter turns and the image stays inside the viewport at every step.
    Rotating does not close the lightbox. Back button closes. A correction survives closing,
    visiting another photo, and reopening. A different photo opens unrotated.
  - Button glyphs confirmed as real characters, not tofu, from a pixel crop.

### Known gaps

- 15 thumbnail basename collisions (30 source files share a name across extensions), so 15
  tiles show their twin's thumbnail. Full-res always opens correctly. Fix requires changing
  the thumb naming scheme in `server.js` and `generate-thumbs.js`. Not done, awaiting the call.
- New images still need a manual `npm run thumbs` before they appear, plus a 5 minute
  server-side list cache.
- Changes are on disk and live, not committed to git.

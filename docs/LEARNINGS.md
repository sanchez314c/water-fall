# Learnings

## Development Insights

### Server-Side Shuffle

Images are shuffled on the server, not the client. This ensures:

- Everyone sees a different order on each visit
- Order is consistent during a session (due to 5min cache)
- Client doesn't need to handle shuffling logic

### Touch Device Detection

Using `matchMedia('(hover: none) and (pointer: coarse)')` is more reliable than user agent sniffing. This correctly identifies tablets and phones without false positives.

### Single HTML File Tradeoffs

Keeping all frontend code in one file has pros and cons:

**Pros**:

- No build step
- Easy deployment
- Fast iteration

**Cons**:

- Harder to maintain as code grows
- No code splitting
- All code loads upfront (though it's small)

For this project's scope, the pros outweigh the cons.

### WebP Thumbnail Naming

Always using `.webp` extension regardless of source format simplifies the frontend. The browser doesn't care about the original format.

### Auto-Scroll Pause Logic

Pausing on user interaction for 3 seconds provides a good balance:

- User feels in control
- Auto-scroll resumes automatically
- No manual toggle needed in most cases

## Gotchas

### Service File Path Mismatch

The `waterfall.service` file references an old path (`portfolio-photos` instead of `Batch03/water-fall`). Always verify paths before deployment.

### No Directory Recursion

The implementation only scans the top level of `IMAGES_DIR`. Subfolders are ignored. This was a design choice for simplicity.

### Sharp Memory Usage

Sharp is memory-efficient, but processing thousands of images can still use lots of RAM. Processing in batches of 10 helps manage this.

### Without Enlargement

Using `withoutEnlargement: true` in Sharp prevents upscaling small images. This is usually desired behavior for thumbnails.

### URL Encoding

Filenames with spaces or special characters must be URL-encoded. Express static serving handles this, but the API must also encode URLs.

## What Didn't Work

### Client-Side Shuffle

Initially considered shuffling on the client. This causes images to jump around if the page is refreshed or the API is called again. Server-side shuffle with caching provides a better experience.

### CSS Grid for Masonry

CSS Grid doesn't support true masonry layout (packing items tightly). CSS columns (`column-count`) work better for this use case.

### Auto-Scroll on Mobile

Auto-scroll interferes with touch gestures. It's better to let mobile users swipe naturally.

## Performance Discoveries

### Lazy Loading Impact

Native `loading="lazy"` significantly reduces initial load time. No JavaScript library needed.

### Intersection Observer

Using IntersectionObserver with 100px rootMargin makes images fade in before they enter the viewport. This feels smoother than waiting for exact visibility.

### Thumbnail Size

800px width provides good balance between quality and file size. Most photos look good at this resolution, and WebP compression keeps files small.

## Future Improvements

If the project grows:

- Consider splitting frontend into separate CSS/JS files
- Add a build step for optimization
- Add database for metadata (titles, descriptions, tags)
- Add upload functionality
- Add album/collection support

For now, simplicity wins.

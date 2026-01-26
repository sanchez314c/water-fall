# FAQ

## General

**Q: What image formats are supported?**
A: JPG, JPEG, PNG, WebP, and GIF.

**Q: Can I change the thumbnail size?**
A: Yes, edit `THUMB_WIDTH` in `generate-thumbs.js` and regenerate thumbnails.

**Q: How do I add new images?**
A: Place images in `IMAGES_DIR` and run `npm run thumbs`. The server will pick them up after cache expiry (5 minutes) or restart.

**Q: Can I organize images into subfolders?**
A: No, the current implementation only scans the top level of `IMAGES_DIR`.

## Behavior

**Q: Why does the order change on each page load?**
A: Images are shuffled randomly on the server. This provides variety on each visit.

**Q: Why doesn't auto-scroll work on mobile?**
A: Auto-scroll is disabled on touch devices where natural swipe scrolling is preferred.

**Q: How do I disable auto-scroll entirely?**
A: Edit `index.html` and set `autoScroll = false` at line 164.

**Q: Can I change the scroll speed?**
A: Yes, use the Speed button in the bottom-right corner, or edit the `speeds` array in `index.html`.

## Technical

**Q: Why is there no build step?**
A: The project uses vanilla JavaScript with no framework, making a build step unnecessary.

**Q: Can I use a different port?**
A: Yes, edit `PORT` in `server.js`.

**Q: Why are thumbnails always WebP?**
A: WebP provides smaller file sizes than JPEG while maintaining quality. Using a single format simplifies the frontend.

**Q: How does caching work?**
A: The image list is cached on the server for 5 minutes. Thumbnails and original images are cached by browsers for 7 days.

## Deployment

**Q: Can I host this on shared hosting?**
A: Only if your host supports Node.js applications. Traditional PHP hosting won't work.

**Q: Do I need to run the thumbnail generator every time?**
A: No, only after adding new images. Existing thumbnails are skipped.

**Q: Can I use Cloudflare Tunnel?**
A: Yes, see DEPLOYMENT.md for instructions.

## Troubleshooting

**Q: Images aren't loading.**
A: Check that `IMAGES_DIR` is correctly configured and the folder is readable.

**Q: Thumbnails aren't generating.**
A: Verify Sharp is installed (`npm list sharp`) and that source images are valid formats.

**Q: The service won't start.**
A: Check the systemd service file paths and user permissions.

**Q: Port 7749 is already in use.**
A: Either stop the conflicting process or change the port in `server.js`.

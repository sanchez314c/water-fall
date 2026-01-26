# Troubleshooting

## Server Issues

### Server won't start

**Symptom**: `npm start` fails with error

**Solutions**:

1. Check if port 7749 is already in use:
   ```bash
   sudo lsof -i :7749
   ```
2. Kill the conflicting process or change port in `server.js`
3. Verify Node.js is installed: `node --version`

### IMAGES_DIR not found

**Symptom**: Server crashes on startup with filesystem error

**Solution**:

1. Create the directory or update `IMAGES_DIR` in `server.js` and `generate-thumbs.js`
2. Verify the path is correct and readable

### Service won't start (systemd)

**Symptom**: `sudo systemctl start waterfall` fails

**Solutions**:

1. Check service status: `sudo systemctl status waterfall`
2. View logs: `sudo journalctl -u waterfall -n 50`
3. Verify paths in `waterfall.service` are correct
4. Check user permissions

## Frontend Issues

### Images not loading

**Symptom**: Grid shows but images are broken

**Solutions**:

1. Open browser DevTools Console and check for errors
2. Verify `/api/images` returns valid JSON
3. Check that `IMAGES_DIR` contains images
4. Verify thumbnails exist in `thumbnails/` directory

### Auto-scroll not working

**Symptom**: Page doesn't scroll automatically

**Solutions**:

1. Check if you're on a touch device (auto-scroll is disabled on mobile)
2. Verify JavaScript is enabled
3. Check Console for errors
4. Click the "Scroll" button to toggle on

### Lightbox not opening

**Symptom**: Clicking images does nothing

**Solutions**:

1. Check Console for JavaScript errors
2. Verify full image URLs are correct
3. Test with a single image first

## Thumbnail Issues

### Thumbnails not generating

**Symptom**: `npm run thumbs` fails or produces no thumbnails

**Solutions**:

1. Verify Sharp is installed: `npm list sharp`
2. Reinstall Sharp: `npm rebuild sharp`
3. Check that source images are valid formats (JPG, PNG, WebP, GIF)
4. Verify file permissions on `thumbnails/` directory
5. Check `IMAGES_DIR` path in `generate-thumbs.js`

### Some thumbnails fail

**Symptom**: Script reports "failed" thumbnails

**Solution**:

- This is normal for corrupt or unsupported images
- The script will attempt a JPEG fallback
- Failed images are skipped and won't appear in the gallery

## Performance Issues

### Slow initial load

**Symptom**: Page takes long time to load

**Solutions**:

1. Generate thumbnails: `npm run thumbs`
2. Reduce number of images in `IMAGES_DIR`
3. Check server CPU/memory usage
4. Verify caching headers are working (DevTools Network tab)

### High memory usage

**Symptom**: Server uses lots of RAM

**Solutions**:

1. Reduce thumbnail batch size in `generate-thumbs.js`
2. Reduce thumbnail width (`THUMB_WIDTH`)
3. Limit number of images in directory

## Deployment Issues

### Cloudflare Tunnel not working

**Symptom**: Tunnel returns 404 or 502

**Solutions**:

1. Verify cloudflared service is running: `sudo systemctl status cloudflared`
2. Check ingress rule in `/etc/cloudflared/config.yml`
3. Verify local server is running: `curl http://localhost:7749`
4. Restart cloudflared: `sudo systemctl restart cloudflared`

### Can't access from LAN

**Symptom**: Works on localhost but not from other devices

**Solutions**:

1. Server binds to `0.0.0.0` (check `server.js`)
2. Check firewall: `sudo ufw status`
3. Allow port: `sudo ufw allow 7749`
4. Verify with: `curl http://192.168.1.200:7749` (use your LAN IP)

## Debug Commands

```bash
# Check if server is running
ps aux | grep node

# Check port is listening
sudo lsof -i :7749

# Test API endpoint
curl http://localhost:7749/api/images

# Check thumbnails
ls -lh thumbnails/

# View service logs
sudo journalctl -u waterfall -f

# Check Sharp installation
npm list sharp
```

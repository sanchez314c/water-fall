# Deployment

## Deployment Options

### Local Development

```bash
npm start
# Server runs on http://localhost:7749
```

### Systemd Service (Recommended for Production)

1. Update `waterfall.service` with correct paths:
   - `WorkingDirectory`: Project directory
   - `ExecStart`: Path to node binary
   - `User`: User to run as

2. Install service:

   ```bash
   sudo cp waterfall.service /etc/systemd/system/waterfall.service
   sudo systemctl daemon-reload
   ```

3. Enable and start:

   ```bash
   sudo systemctl enable waterfall
   sudo systemctl start waterfall
   ```

4. Check status:
   ```bash
   sudo systemctl status waterfall
   ```

### Cloudflare Tunnel (Public HTTPS)

Expose via Cloudflare Tunnel for public HTTPS access:

1. Add ingress rule to `/etc/cloudflared/config.yml`:

   ```yaml
   - hostname: photos.jasonpaulmichaels.co
     service: http://localhost:7749
   ```

2. Restart cloudflared:

   ```bash
   sudo systemctl restart cloudflared
   ```

3. Route DNS:

   ```bash
   cloudflared tunnel route dns <tunnel-name> photos.jasonpaulmichaels.co
   ```

4. Verify:
   ```bash
   curl -I https://photos.jasonpaulmichaels.co
   ```

### Reverse Proxy (Nginx/Apache)

Place behind nginx for additional security and performance:

```nginx
server {
    listen 80;
    server_name photos.example.com;

    location / {
        proxy_pass http://localhost:7749;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## Environment Variables

No environment variables are used. Configuration is via hardcoded constants in `server.js` and `generate-thumbs.js`:

- `PORT`: 7749
- `IMAGES_DIR`: Path to source images (must be configured)
- `THUMBS_DIR`: `./thumbnails`
- `CACHE_TTL`: 300000 (5 minutes)

## Port Configuration

To change the port, edit `server.js`:

```javascript
const PORT = 7749; // Change this
```

Update firewall and systemd service accordingly.

## Post-Deployment Verification

1. **Server is running**:

   ```bash
   curl http://localhost:7749/api/images
   ```

2. **Images load**:
   - Open in browser
   - Check that images display
   - Verify thumbnails load

3. **Auto-scroll works** (desktop):
   - Page should start scrolling after 2 seconds
   - Controls should be visible

4. **Mobile works**:
   - Test on mobile device or browser dev tools
   - Swipe should work smoothly
   - No auto-scroll on touch devices

## Troubleshooting

### Service won't start

- Check paths in `waterfall.service`
- Check user permissions
- Check journalctl: `sudo journalctl -u waterfall -n 50`

### Port already in use

- Find process: `sudo lsof -i :7749`
- Kill process or change port

### Images don't load

- Verify `IMAGES_DIR` exists and is readable
- Check file permissions
- Check server logs

### Thumbnails missing

- Run `npm run thumbs`
- Verify `thumbnails/` directory exists

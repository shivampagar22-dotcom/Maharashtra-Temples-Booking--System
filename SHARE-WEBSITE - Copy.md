# How to Share Your Website with Others

## Option 1: Local Network (LAN) - Same Wi-Fi/Ethernet

### Step 1: Start the Server
```bash
node server.js
```

### Step 2: Find Your IP Address
Your IP address is: **192.168.1.7**

Or find it manually:
- Windows: Run `ipconfig` and look for "IPv4 Address"
- Mac/Linux: Run `ifconfig` and look for "inet"

### Step 3: Share the URL
Share this URL with others on the **same network** (same Wi-Fi):
```
http://192.168.1.7:3000
```

### Step 4: Allow Firewall Access (Important!)
Windows Firewall may block the connection. To allow it:

1. Open Windows Defender Firewall
2. Click "Allow an app or feature through Windows Firewall"
3. Click "Change Settings" → "Allow another app"
4. Browse to Node.js (usually: `C:\Program Files\nodejs\node.exe`)
5. Check both "Private" and "Public" networks
6. Click OK

**OR** Quick method:
- When someone tries to access, Windows will ask to allow Node.js through firewall
- Click "Allow access"

## Option 2: Internet Access (Outside Your Network)

### Using ngrok (Free, Easy)
1. Download ngrok: https://ngrok.com/download
2. Extract and run:
   ```bash
   ngrok http 3000
   ```
3. Share the ngrok URL (e.g., `https://abc123.ngrok.io`)
4. Anyone can access from anywhere!

### Using Cloud Hosting (Production)

Below are two simple, reliable ways to host globally:

#### Option A: Render (recommended for this app)
This project is an Express server and static site. Render runs it as a Node Web Service.

Steps:
1. Create a free account at https://render.com
2. Push this folder to a Git repo (GitHub/GitLab/Bitbucket)
3. In Render → New → Web Service → Connect your repo
4. When asked, set:
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `node server.js`
   - Health Check Path: `/api/health`
5. Alternatively, add `render.yaml` (already in repo). Render will auto-detect and configure.
6. Set environment variables:
   - `JWT_SECRET` (generate any strong value)
   - `ADMIN_EMAILS` (comma-separated emails that should have admin access)
7. Deploy. Render gives you a global HTTPS URL, e.g. `https://maharashtra-temples.onrender.com`

Notes on data persistence:
- Current app stores JSON/SQLite under `data/`. On free Render, the filesystem may be reset on redeploys. For production persistence, attach a paid Render Disk or move data to a managed DB (e.g., PostgreSQL).

#### Option B: Railway
Railway is also simple for Express apps.

Steps:
1. Create account at https://railway.app and install Railway CLI (optional)
2. Create a new project → Deploy from repo
3. Railway auto-detects Node and uses `npm start` → `node server.js`
4. Set environment variables: `JWT_SECRET`, `ADMIN_EMAILS`
5. Deploy. Railway provides a global HTTPS URL.
6. For persistence, create a Volume or use a managed DB service.

### Custom Domain + HTTPS
On Render or Railway, you can attach your own domain:
1. Buy a domain from any registrar (e.g., Namecheap, GoDaddy).
2. In your hosting dashboard, open the service → Custom Domain → Add domain.
3. Follow the DNS instructions provided (usually create a `CNAME` pointing to your host URL or an `A` record to the IP).
4. Wait for DNS propagation (5–30 minutes). HTTPS certificates are issued automatically.
5. Visit your domain to confirm it serves your site.

#### Other options
- **DigitalOcean / AWS EC2**: Run a Node VM with `pm2`+Nginx for full control.
- **Vercel/Netlify**: Better for static sites. This app uses a long-running Express server, so use their functions or choose Render/Railway instead.

## Option 3: Mobile Hotspot
1. Create a mobile hotspot on your phone
2. Connect your computer and other devices to the hotspot
3. Share your computer's IP address from the hotspot network
4. Others can access via that IP

## Testing Access

### On Your Computer:
- Local: `http://localhost:3000`
- Network: `http://192.168.1.7:3000`

### On Other Devices (Same Network):
- Phone/Tablet: `http://192.168.1.7:3000`
- Other Computers: `http://192.168.1.7:3000`

## Troubleshooting

### "Can't connect" or "Connection refused"
- Check Windows Firewall settings
- Make sure server is running
- Verify IP address is correct
- Ensure devices are on the same network

### "This site can't be reached"
- Check if port 3000 is accessible
- Try disabling firewall temporarily (for testing only)
- Verify server is listening on 0.0.0.0 (not just localhost)

### "Page loads but images don't show"
- Check if image files exist
- Verify file paths are correct
- Check browser console for errors

## Security Notes

⚠️ **Important for Production:**
- Current setup is for development only
- Don't expose sensitive data
- Use HTTPS in production
- Set up proper authentication
- Configure ADMIN_EMAILS environment variable
- Use a strong JWT_SECRET
 - Prefer persistent storage (DB or attached disk) in production

## Quick Start Command

To start server and show IP:
```bash
node server.js
```

Then share: `http://192.168.1.7:3000`


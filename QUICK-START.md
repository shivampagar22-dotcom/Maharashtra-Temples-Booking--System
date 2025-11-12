# 🚀 Quick Start Guide - Share Your Website

## Step 1: Start the Server
Double-click `start-server.bat` or run:
```bash
node server.js
```

## Step 2: Check the Network URL
The server will automatically show your IP address:
```
🌐 Network access:  http://192.168.1.7:3000
```

## Step 3: Allow Firewall Access
**IMPORTANT:** Windows Firewall may block connections!

### Quick Method:
1. When someone tries to access, Windows will ask to allow Node.js
2. Click "Allow access"

### Manual Method:
1. Run `allow-firewall.bat` for instructions
2. Or go to: Windows Defender Firewall → Allow an app → Add Node.js

## Step 4: Share the URL
Share this URL with others on the **same Wi-Fi/Network**:
```
http://192.168.1.7:3000
```

## ✅ Test It
- **On your computer:** http://localhost:3000
- **On your phone (same Wi-Fi):** http://192.168.1.7:3000
- **On other devices (same Wi-Fi):** http://192.168.1.7:3000

## 🔒 Admin Access
- URL: http://192.168.1.7:3000/admin.html
- Email: `admin@temples.com`
- Password: `admin123`

## ❌ Troubleshooting

### Can't access from other devices?
1. ✅ Check Windows Firewall settings
2. ✅ Make sure devices are on the same network
3. ✅ Verify server is running
4. ✅ Check the IP address is correct

### Need Internet access (outside your network)?
Use **ngrok** (free):
```bash
ngrok http 3000
```
Then share the ngrok URL (e.g., `https://abc123.ngrok.io`)

---

**Your Current IP:** 192.168.1.7  
**Port:** 3000  
**Network URL:** http://192.168.1.7:3000


# How to Start the Server

## Method 1: Using Command Prompt/PowerShell
1. Open Command Prompt or PowerShell
2. Navigate to the project folder:
   ```
   cd D:\pro2
   ```
3. Start the server:
   ```
   node server.js
   ```
4. You should see: `Server running on http://localhost:3000`
5. Open your browser and go to: `http://localhost:3000`

## Method 2: Using the Batch File
1. Double-click `start-server.bat`
2. Wait for the message: `Server running on http://localhost:3000`
3. Open your browser and go to: `http://localhost:3000`

## Troubleshooting

### Server won't start?
- Make sure Node.js is installed: `node -v`
- Install dependencies: `npm install`

### Can't access in browser?
- Try: `http://127.0.0.1:3000` instead of `localhost`
- Check if port 3000 is already in use
- Try a different browser
- Check Windows Firewall settings

### Admin Login
- Email: `admin@temples.com`
- Password: `admin123`

## Port Already in Use?
If port 3000 is already in use, you can:
1. Kill the process using port 3000:
   ```
   netstat -ano | findstr :3000
   taskkill /PID <process_id> /F
   ```
2. Or change the port in `server.js` (line 15)


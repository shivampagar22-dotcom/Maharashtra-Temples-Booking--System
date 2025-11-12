Maharashtra Temples - Fullstack

Run backend
- Install Node.js 18+
- In this folder run:
```bash
npm install
npm start
```
Server: `http://localhost:3000`

API
- POST `/api/auth/register` { name, email, password }
- POST `/api/auth/login` { email, password }
- GET `/api/auth/me` (Bearer token)
- POST `/api/bookings` (Bearer token) – send booking payload from form
- POST `/api/inquiries` – send inquiry payload from form

Data is stored under `data/` JSON files.

SQLite database
- The server now also writes to `data/app.db` (SQLite) using `better-sqlite3`.
- No setup needed; tables are created automatically.

## Deploy via GitHub

1) Create a GitHub repository
- Go to `https://github.com/new`
- Name it (e.g., `maharashtra-temples`)
- Keep it public or private
- Do NOT initialize with a README (we already have one)

2) Initialize Git locally (if Git is installed)
- In PowerShell from `d:\pro2` run:
  - `git init`
  - `git add -A`
  - `git commit -m "Initial commit: temples site"`
  - `git branch -M main`
  - `git remote add origin https://github.com/<your-username>/<your-repo>.git`
  - `git push -u origin main`

3) Connect to Render for global hosting
- In Render: New → Web Service → connect your GitHub repo
- Render uses `render.yaml` to build and start
- Set env vars: `JWT_SECRET`, optional `ADMIN_EMAILS`
- Deploy; you will get a global HTTPS URL

Notes
- `.gitignore` excludes `data/` and local `.env` to avoid committing sensitive/runtime files.
- On free tiers, the filesystem may reset on redeploys; use an attached disk or managed DB for persistence.

## Deployment

### Render (recommended)
Use the included `render.yaml` to deploy a Node Web Service.
- Build Command: `npm install`
- Start Command: `node server.js`
- Health Check: `/api/health`

Set environment variables:
- `JWT_SECRET` – any strong random string
- `ADMIN_EMAILS` – comma-separated list of admin emails (optional)
- `NODE_VERSION` – e.g., `18`

Optional SMS (Twilio):
- `TWILIO_ACCOUNT_SID` – your Twilio Account SID
- `TWILIO_AUTH_TOKEN` – your Twilio Auth Token
- `TWILIO_FROM` – Twilio phone number in E.164 (e.g., `+12025550123`)
Notes:
- Phone numbers are normalized to E.164; India 10-digit numbers auto-prefix to `+91`.
- If Twilio is not configured, booking still succeeds; SMS is skipped.

Data persistence:
- The app writes to `data/` (JSON/SQLite). On free tiers, filesystem persistence can be limited; consider attaching a disk or using a managed database for production.

### Railway
Deploy from repo, Railway auto-detects Node.
- Script: `npm start` → `node server.js`
- Set `JWT_SECRET`, `ADMIN_EMAILS`


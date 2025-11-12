require('dotenv').config();
const express = require('express');
const path = require('path');
const fs = require('fs').promises;
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
let Database;
try {
  Database = require('better-sqlite3');
} catch (e) {
  console.warn('[startup] better-sqlite3 not installed; falling back to JSON storage.');
}

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';
const TWILIO_ACCOUNT_SID = process.env.TWILIO_ACCOUNT_SID || '';
const TWILIO_AUTH_TOKEN = process.env.TWILIO_AUTH_TOKEN || '';
const TWILIO_FROM = process.env.TWILIO_FROM || '';
const DATA_DIR = path.join(__dirname, 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const BOOKINGS_FILE = path.join(DATA_DIR, 'bookings.json');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');
const PROFILES_FILE = path.join(DATA_DIR, 'profiles.json');
const DB_FILE = path.join(DATA_DIR, 'app.db');
const ADMINS = (process.env.ADMIN_EMAILS || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Simple image proxy to avoid browser ORB/CORS blocks for external images
app.get('/img-proxy', async (req, res) => {
  try {
    const url = req.query.url;
    if (!url) {
      return res.status(400).send('Missing url parameter');
    }
    const resp = await fetch(url);
    if (!resp.ok) {
      return res.status(resp.status).send('Upstream error');
    }
    const contentType = resp.headers.get('content-type') || 'image/jpeg';
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    const arrayBuf = await resp.arrayBuffer();
    return res.send(Buffer.from(arrayBuf));
  } catch (err) {
    console.error('Image proxy error:', err);
    return res.status(502).send('Proxy error');
  }
});

// SEO: dynamic sitemap.xml based on current host
app.get('/sitemap.xml', (req, res) => {
  const proto = (req.headers['x-forwarded-proto'] || req.protocol || 'http');
  const base = `${proto}://${req.get('host')}`;
  const pages = ['/', '/index.html', '/temple.html', '/profile.html', '/admin.html'];
  const lastmod = new Date().toISOString().split('T')[0];
  const urls = pages.map(p => `    <url>\n      <loc>${base}${p}</loc>\n      <lastmod>${lastmod}</lastmod>\n      <changefreq>weekly</changefreq>\n      <priority>${p === '/' ? '1.0' : '0.8'}</priority>\n    </url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
  res.set('Content-Type', 'application/xml');
  res.send(xml);
});

// SEO: robots.txt that points to sitemap
app.get('/robots.txt', (req, res) => {
  const proto = (req.headers['x-forwarded-proto'] || req.protocol || 'http');
  const base = `${proto}://${req.get('host')}`;
  const txt = `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`;
  res.type('text/plain').send(txt);
});

async function ensureDataFiles() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  for (const file of [USERS_FILE, BOOKINGS_FILE, INQUIRIES_FILE]) {
    try {
      await fs.access(file);
    } catch {
      await fs.writeFile(file, '[]', 'utf8');
    }
  }
  // profiles.json as object map { [userId]: {phone,gender,age} }
  try {
    await fs.access(PROFILES_FILE);
  } catch {
    await fs.writeFile(PROFILES_FILE, '{}', 'utf8');
  }
}

async function readJson(file) {
  const txt = await fs.readFile(file, 'utf8');
  return JSON.parse(txt || '[]');
}

async function writeJson(file, data) {
  await fs.writeFile(file, JSON.stringify(data, null, 2), 'utf8');
}

// Optional Twilio client
let twilioClient = null;
try {
  if (TWILIO_ACCOUNT_SID && TWILIO_AUTH_TOKEN) {
    const twilio = require('twilio');
    twilioClient = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);
    console.log('[startup] Twilio configured for SMS sending');
  } else {
    console.log('[startup] Twilio not configured; SMS sending disabled');
  }
} catch (e) {
  console.warn('[startup] Twilio module not available; SMS sending disabled');
}

function normalizeIndianPhone(phone) {
  if (!phone) return null;
  const digits = String(phone).replace(/[^0-9+]/g, '');
  // If already E.164
  if (digits.startsWith('+')) return digits;
  // If 10 digits, assume Indian mobile, prefix +91
  const justNums = digits.replace(/[^0-9]/g, '');
  if (justNums.length === 10) return '+91' + justNums;
  // If 12 digits starting with 91, add +
  if (justNums.length === 12 && justNums.startsWith('91')) return '+' + justNums;
  // Fallback: return with +
  return '+' + justNums;
}

function authMiddleware(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Unauthorized' });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = { id: payload.id, email: payload.email, name: payload.name };
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
}

function adminMiddleware(req, res, next) {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
  // In development: if no ADMIN_EMAILS set, allow any logged-in user
  // In production: require ADMIN_EMAILS to be set
  if (ADMINS.length === 0) {
    console.warn('[admin] No ADMIN_EMAILS set - allowing all authenticated users (development mode)');
    next();
    return;
  }
  const isAdmin = ADMINS.includes((req.user.email || '').toLowerCase());
  if (!isAdmin) return res.status(403).json({ message: 'Forbidden: Admin access required' });
  next();
}

// ---------------- SQLite DB ----------------
let db, dbUsers, dbBookings, dbInquiries;
if (Database) {
  function ensureDb() {
    const db = new Database(DB_FILE);
    db.pragma('journal_mode = WAL');
    db.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        passwordHash TEXT NOT NULL,
        createdAt TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS bookings (
        id TEXT PRIMARY KEY,
        userId TEXT NOT NULL,
        data TEXT NOT NULL,
        createdAt TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS inquiries (
        id TEXT PRIMARY KEY,
        data TEXT NOT NULL,
        createdAt TEXT NOT NULL
      );
    `);
    return db;
  }
  db = ensureDb();
  dbUsers = {
    findByEmail: (email) => db.prepare('SELECT * FROM users WHERE lower(email)=lower(?)').get(email),
    insert: (user) => db.prepare('INSERT INTO users (id,name,email,passwordHash,createdAt) VALUES (@id,@name,@email,@passwordHash,@createdAt)').run(user),
    updateProfile: (userId, updates) => {
      // For SQLite lightweight approach: store profile fields in a JSON alongside users using a separate table would be ideal,
      // but to keep compatibility with JSON mode, we won't alter schema; instead, return null so JSON mode handles updates.
      return null;
    }
  };
  dbBookings = {
    insert: (booking) => db.prepare('INSERT INTO bookings (id,userId,data,createdAt) VALUES (@id,@userId,@data,@createdAt)').run(booking),
    all: () => db.prepare('SELECT id,userId,data,createdAt FROM bookings ORDER BY createdAt DESC').all(),
    findConflict: (templeName, serviceType, bookingDate, timeSlot) => {
      const allBookings = db.prepare('SELECT data FROM bookings').all();
      return allBookings.find(booking => {
        try {
          const data = JSON.parse(booking.data);
          return data.templeName === templeName &&
                 data.serviceType === serviceType &&
                 data.bookingDate === bookingDate &&
                 data.timeSlot === timeSlot;
        } catch {
          return false;
        }
      });
    }
  };
  dbInquiries = {
    insert: (inq) => db.prepare('INSERT INTO inquiries (id,data,createdAt) VALUES (@id,@data,@createdAt)').run(inq),
    all: () => db.prepare('SELECT id,data,createdAt FROM inquiries ORDER BY createdAt DESC').all()
  };

  // Migrate from JSON storage if tables are empty
  (async () => {
    try {
      const usersCount = db.prepare('SELECT COUNT(1) AS c FROM users').get().c;
      if (usersCount === 0) {
        try {
          const users = await readJson(USERS_FILE);
          for (const u of users) {
            const row = {
              id: String(u.id || Date.now() + Math.random()),
              name: String(u.name || ''),
              email: String(u.email || '').toLowerCase(),
              passwordHash: String(u.passwordHash || ''),
              createdAt: String(u.createdAt || new Date().toISOString())
            };
            if (row.email && row.passwordHash) {
              try { dbUsers.insert(row); } catch {}
            }
          }
          console.log('[migrate] Users imported to SQLite');
        } catch {}
      }
      const bookingsCount = db.prepare('SELECT COUNT(1) AS c FROM bookings').get().c;
      if (bookingsCount === 0) {
        try {
          const bookings = await readJson(BOOKINGS_FILE);
          for (const b of bookings) {
            const record = {
              id: String(b.id || Date.now() + Math.random()),
              userId: String(b.userId || ''),
              data: JSON.stringify(b),
              createdAt: String(b.createdAt || new Date().toISOString())
            };
            if (record.userId) {
              try { dbBookings.insert(record); } catch {}
            }
          }
          console.log('[migrate] Bookings imported to SQLite');
        } catch {}
      }
      const inquiriesCount = db.prepare('SELECT COUNT(1) AS c FROM inquiries').get().c;
      if (inquiriesCount === 0) {
        try {
          const inquiries = await readJson(INQUIRIES_FILE);
          for (const i of inquiries) {
            const record = {
              id: String(i.id || Date.now() + Math.random()),
              data: JSON.stringify(i),
              createdAt: String(i.createdAt || new Date().toISOString())
            };
            try { dbInquiries.insert(record); } catch {}
          }
          console.log('[migrate] Inquiries imported to SQLite');
        } catch {}
      }
    } catch (e) {
      console.warn('[migrate] Skipped:', e?.message);
    }
  })();
}

// Auth routes
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password, age, gender, phone } = req.body || {};
  if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
  const existing = dbUsers ? dbUsers.findByEmail(email) : (await readJson(USERS_FILE)).find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(409).json({ message: 'Email already registered' });
  }
  const id = Date.now().toString();
  const passwordHash = await bcrypt.hash(password, 10);
  const user = { id, name, email, passwordHash, createdAt: new Date().toISOString(), profile: { age: age || null, gender: gender || null, phone: phone || null } };
  if (dbUsers) {
    dbUsers.insert(user);
  } else {
    const users = await readJson(USERS_FILE);
    users.push(user);
    await writeJson(USERS_FILE, users);
  }
  const token = jwt.sign({ id, email, name }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id, name, email, profile: user.profile } });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ message: 'Missing fields' });
  const user = dbUsers ? dbUsers.findByEmail(email) : (await readJson(USERS_FILE)).find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ id: user.id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, profile: user.profile || null } });
});

app.get('/api/auth/me', authMiddleware, (req, res) => {
  res.json({ user: req.user });
});

// Helper function to check booking conflicts
async function checkBookingConflict(bookingData) {
  const { templeName, serviceType, bookingDate, timeSlot } = bookingData;
  
  if (!templeName || !serviceType || !bookingDate || !timeSlot) {
    return null; // Invalid booking data, let it fail validation elsewhere
  }

  if (dbBookings && dbBookings.findConflict) {
    // SQLite database
    const conflict = dbBookings.findConflict(templeName, serviceType, bookingDate, timeSlot);
    if (conflict) {
      try {
        return JSON.parse(conflict.data);
      } catch {
        return conflict;
      }
    }
    return null;
  } else {
    // JSON file storage
    const bookings = await readJson(BOOKINGS_FILE);
    const conflict = bookings.find(booking => 
      booking.templeName === templeName &&
      booking.serviceType === serviceType &&
      booking.bookingDate === bookingDate &&
      booking.timeSlot === timeSlot
    );
    return conflict || null;
  }
}

// Data routes
app.post('/api/bookings', authMiddleware, async (req, res) => {
  // Check for booking conflicts
  const conflict = await checkBookingConflict(req.body);
  
  if (conflict) {
    return res.status(409).json({
      message: 'This time slot is already booked. Please choose a different time slot or date.',
      conflict: {
        templeName: conflict.templeName,
        serviceType: conflict.serviceType,
        bookingDate: conflict.bookingDate,
        timeSlot: conflict.timeSlot
      },
      code: 'BOOKING_CONFLICT'
    });
  }

  const record = { id: Date.now().toString(), userId: req.user.id, data: JSON.stringify(req.body), createdAt: new Date().toISOString() };
  if (dbBookings) {
    dbBookings.insert(record);
  } else {
    const bookings = await readJson(BOOKINGS_FILE);
    bookings.push({ id: record.id, userId: record.userId, ...req.body, createdAt: record.createdAt });
    await writeJson(BOOKINGS_FILE, bookings);
  }
  // Attempt SMS sending
  let sms = { attempted: false, sent: false };
  try {
    const toPhoneRaw = req.body.phone || null;
    const toPhone = normalizeIndianPhone(toPhoneRaw);
    const details = req.body || {};
    const message = `Your booking is successfully confirmed.\nTemple: ${details.templeName || ''}\nService: ${details.serviceType || ''}\nDate: ${details.bookingDate || ''}\nTime: ${details.timeSlot || ''}\nPeople: ${details.peopleCount || ''}`;
    if (twilioClient && TWILIO_FROM && toPhone) {
      sms.attempted = true;
      const resp = await twilioClient.messages.create({
        from: TWILIO_FROM,
        to: toPhone,
        body: message
      });
      sms.sent = !!resp && !!resp.sid;
      sms.to = toPhone;
      sms.sid = resp.sid;
    } else {
      sms.attempted = false;
      sms.error = 'Twilio not configured or phone missing';
    }
  } catch (e) {
    sms.attempted = true;
    sms.sent = false;
    sms.error = e && e.message ? e.message : 'SMS sending failed';
  }

  res.json({ booking: { id: record.id, userId: record.userId, ...req.body, createdAt: record.createdAt }, sms });
});

// Profile routes
app.get('/api/me', authMiddleware, async (req, res) => {
  // load base user (from DB or users.json)
  let baseUser = null;
  if (dbUsers) {
    baseUser = dbUsers.findByEmail(req.user.email);
  } else {
    const users = await readJson(USERS_FILE);
    baseUser = users.find(u => (u.email || '').toLowerCase() === (req.user.email || '').toLowerCase());
  }
  if (!baseUser) return res.status(404).json({ message: 'User not found' });
  // load profile override from profiles.json
  const profilesRaw = await fs.readFile(PROFILES_FILE, 'utf8');
  const profiles = JSON.parse(profilesRaw || '{}');
  const profile = profiles[baseUser.id] || baseUser.profile || null;
  return res.json({ user: { id: baseUser.id, name: baseUser.name, email: baseUser.email, profile } });
});

app.put('/api/me', authMiddleware, async (req, res) => {
  const { name, profile } = req.body || {};
  // Update name in users.json if present (JSON mode). For SQLite, skip name update.
  if (!dbUsers) {
    const users = await readJson(USERS_FILE);
    const idx = users.findIndex(u => (u.id || '') === req.user.id);
    if (idx !== -1 && typeof name === 'string' && name.trim()) {
      users[idx].name = name.trim();
      await writeJson(USERS_FILE, users);
    }
  }
  // Persist profile in profiles.json (works regardless of DB mode)
  const profilesRaw = await fs.readFile(PROFILES_FILE, 'utf8');
  const profiles = JSON.parse(profilesRaw || '{}');
  const existing = profiles[req.user.id] || {};
  profiles[req.user.id] = {
    ...existing,
    age: profile && 'age' in profile ? profile.age : existing.age || null,
    gender: profile && 'gender' in profile ? profile.gender : existing.gender || null,
    phone: profile && 'phone' in profile ? profile.phone : existing.phone || null
  };
  await fs.writeFile(PROFILES_FILE, JSON.stringify(profiles, null, 2), 'utf8');
  // Load final user to return
  let finalName = name;
  if (!finalName) {
    if (!dbUsers) {
      const users = await readJson(USERS_FILE);
      const u = users.find(u => (u.id || '') === req.user.id);
      finalName = (u && u.name) || req.user.name;
    } else {
      finalName = req.user.name;
    }
  }
  res.json({ user: { id: req.user.id, name: finalName, email: req.user.email, profile: profiles[req.user.id] } });
});

app.get('/api/me/bookings', authMiddleware, async (req, res) => {
  if (dbBookings) {
    const rows = dbBookings.all()
      .filter(r => r.userId === req.user.id)
      .map(r => ({ id: r.id, userId: r.userId, createdAt: r.createdAt, ...JSON.parse(r.data) }));
    return res.json({ bookings: rows });
  } else {
    const bookings = await readJson(BOOKINGS_FILE);
    return res.json({ bookings: bookings.filter(b => b.userId === req.user.id) });
  }
});

app.post('/api/inquiries', async (req, res) => {
  const record = { id: Date.now().toString(), data: JSON.stringify(req.body), createdAt: new Date().toISOString() };
  if (dbInquiries) {
    dbInquiries.insert(record);
  } else {
    const inquiries = await readJson(INQUIRIES_FILE);
    inquiries.push({ id: record.id, ...req.body, createdAt: record.createdAt });
    await writeJson(INQUIRIES_FILE, inquiries);
  }
  res.json({ inquiry: { id: record.id, ...req.body, createdAt: record.createdAt } });
});

// Health / storage mode
app.get('/api/health', async (req, res) => {
  const storage = Database ? 'sqlite' : 'json';
  const exists = { users: false, bookings: false, inquiries: false, db: false };
  try { await fs.access(USERS_FILE); exists.users = true; } catch {}
  try { await fs.access(BOOKINGS_FILE); exists.bookings = true; } catch {}
  try { await fs.access(INQUIRIES_FILE); exists.inquiries = true; } catch {}
  try { await fs.access(DB_FILE); exists.db = true; } catch {}
  res.json({
    status: 'ok',
    storage,
    files: exists
  });
});

// Admin listing routes
app.get('/api/admin/bookings', authMiddleware, adminMiddleware, async (req, res) => {
  if (dbBookings) {
    const rows = dbBookings.all().map(r => ({ id: r.id, userId: r.userId, createdAt: r.createdAt, ...JSON.parse(r.data) }));
    res.json({ bookings: rows });
  } else {
    const bookings = await readJson(BOOKINGS_FILE);
    res.json({ bookings });
  }
});

app.get('/api/admin/inquiries', authMiddleware, adminMiddleware, async (req, res) => {
  if (dbInquiries) {
    const rows = dbInquiries.all().map(r => ({ id: r.id, createdAt: r.createdAt, ...JSON.parse(r.data) }));
    res.json({ inquiries: rows });
  } else {
    const inquiries = await readJson(INQUIRIES_FILE);
    res.json({ inquiries });
  }
});

// Fallback to index
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

ensureDataFiles().then(() => {
  // Get local IP address for network access
  const os = require('os');
  const interfaces = os.networkInterfaces();
  const addresses = [];
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        addresses.push(iface.address);
      }
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('✅ Server is running!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`📍 Local access:    http://localhost:${PORT}`);
    if (addresses.length > 0) {
      console.log(`🌐 Network access:  http://${addresses[0]}:${PORT}`);
      if (addresses.length > 1) {
        addresses.slice(1).forEach(addr => {
          console.log(`                   http://${addr}:${PORT}`);
        });
      }
      console.log('\n💡 Share the network URL with others on your network!');
      console.log('⚠️  Make sure Windows Firewall allows Node.js connections.');
    } else {
      console.log('🌐 Network access:  (No network interface found)');
    }
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  });
});



import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import {
  DB_PATH,
  db,
  getAllPublicData,
  getAuthConfig,
  hashPasscode,
  resetCafeTable,
  resetRoomsTable,
  resetSettingsTable,
  setAuthConfig,
  verifyPasscodeHash,
} from './db.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 4000);
const UPLOADS_DIR = path.join(__dirname, 'uploads', 'cafe');
const FRONTEND_DIST = path.resolve(__dirname, '..', 'frontend', 'dist');

fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const app = express();
app.use(cors());
app.use(express.json({ limit: '4mb' }));

// Serve uploaded café item photos
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname || '.jpg').toLowerCase() || '.jpg';
    const safeId = String(req.params.id || 'item').replace(/[^a-zA-Z0-9_-]/g, '');
    cb(null, `${safeId}-${Date.now()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image uploads are allowed'));
    }
  },
});

function getBearerToken(req) {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) return null;
  return auth.slice(7).trim() || null;
}

function getSessionInfo(token) {
  if (!token) return null;
  const row = db
    .prepare('SELECT token, role, expires_at FROM admin_sessions WHERE token = ?')
    .get(token);
  if (!row) return null;
  if (new Date(row.expires_at).getTime() <= Date.now()) {
    db.prepare('DELETE FROM admin_sessions WHERE token = ?').run(token);
    return null;
  }
  return { token: row.token, role: row.role || 'admin' };
}

function requireAdmin(req, res, next) {
  const token = getBearerToken(req);
  const session = getSessionInfo(token);
  if (!session) {
    return res.status(401).json({ error: 'Unauthorized: valid admin session required' });
  }
  req.adminRole = session.role;
  next();
}

function requireSuperAdmin(req, res, next) {
  const token = getBearerToken(req);
  const session = getSessionInfo(token);
  if (!session) {
    return res.status(401).json({ error: 'Unauthorized: valid session required' });
  }
  if (session.role !== 'superadmin') {
    return res.status(403).json({ error: 'Forbidden: Super Admin privileges required' });
  }
  req.adminRole = 'superadmin';
  next();
}

function getSuperStatusPayload() {
  const nowIso = new Date().toISOString();
  db.prepare('DELETE FROM admin_sessions WHERE expires_at <= ?').run(nowIso);
  const adminCountRow = db
    .prepare("SELECT COUNT(*) as cnt FROM admin_sessions WHERE role = 'admin'")
    .get();
  const superCountRow = db
    .prepare("SELECT COUNT(*) as cnt FROM admin_sessions WHERE role = 'superadmin'")
    .get();
  const adminAccessEnabled = getAuthConfig('admin_access_enabled') !== '0';
  const pub = getAllPublicData();

  return {
    adminAccessEnabled,
    activeAdminSessions: Number(adminCountRow?.cnt || 0),
    activeSuperSessions: Number(superCountRow?.cnt || 0),
    siteClosed: Boolean(pub.siteSettings.siteClosed),
    siteClosedMessageFa: pub.siteSettings.siteClosedMessageFa,
    siteClosedMessageEn: pub.siteSettings.siteClosedMessageEn,
  };
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, dbPath: DB_PATH });
});

// Public bootstrap payload (rooms, cafe items, settings including siteClosed)
app.get('/api/public/bootstrap', (_req, res) => {
  res.json(getAllPublicData());
});

// Unified Admin / Super Admin login (same login form, different passcodes)
app.post('/api/admin/login', (req, res) => {
  const passcode = String(req.body?.passcode || '').trim();
  if (!passcode) {
    return res.status(401).json({ error: 'Invalid passcode' });
  }

  db.prepare('DELETE FROM admin_sessions WHERE expires_at <= ?').run(new Date().toISOString());

  const superHash = getAuthConfig('super_passcode_hash');
  const adminHash = getAuthConfig('admin_passcode_hash');

  let role = null;
  if (verifyPasscodeHash(passcode, superHash)) {
    role = 'superadmin';
  } else if (verifyPasscodeHash(passcode, adminHash)) {
    const adminEnabled = getAuthConfig('admin_access_enabled') !== '0';
    if (!adminEnabled) {
      return res.status(403).json({
        error: 'Regular admin access is currently locked by Super Admin',
        code: 'ADMIN_DISABLED',
      });
    }
    role = 'admin';
  }

  if (!role) {
    return res.status(401).json({ error: 'Invalid passcode' });
  }

  const token = crypto.randomBytes(32).toString('hex');
  const now = new Date();
  const expiresAt = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  db.prepare('INSERT INTO admin_sessions (token, role, created_at, expires_at) VALUES (?, ?, ?, ?)').run(
    token,
    role,
    now.toISOString(),
    expiresAt.toISOString()
  );

  res.json({ token, role, expiresAt: expiresAt.toISOString() });
});

app.get('/api/admin/verify', (req, res) => {
  const token = getBearerToken(req);
  const session = getSessionInfo(token);
  if (!session) {
    return res.json({ valid: false, role: null });
  }
  res.json({ valid: true, role: session.role });
});

app.post('/api/admin/logout', (req, res) => {
  const token = getBearerToken(req);
  if (token) {
    db.prepare('DELETE FROM admin_sessions WHERE token = ?').run(token);
  }
  res.json({ ok: true });
});

// ==================== SUPER ADMIN ONLY ENDPOINTS ====================
app.get('/api/super/status', requireSuperAdmin, (_req, res) => {
  res.json(getSuperStatusPayload());
});

// Only Super Admin can change regular admin passcode
app.put('/api/super/admin-passcode', requireSuperAdmin, (req, res) => {
  const newPasscode = String(req.body?.newPasscode || '').trim();
  if (newPasscode.length < 4) {
    return res.status(400).json({ error: 'Passcode must be at least 4 characters' });
  }
  const superHash = getAuthConfig('super_passcode_hash');
  if (verifyPasscodeHash(newPasscode, superHash)) {
    return res.status(400).json({ error: 'Admin passcode must differ from Super Admin passcode' });
  }

  setAuthConfig('admin_passcode_hash', hashPasscode(newPasscode));
  res.json({ ok: true });
});

// Only Super Admin can lock/unlock regular admin login access
app.put('/api/super/admin-access', requireSuperAdmin, (req, res) => {
  const enabled = Boolean(req.body?.enabled);
  setAuthConfig('admin_access_enabled', enabled ? '1' : '0');
  if (!enabled) {
    db.prepare("DELETE FROM admin_sessions WHERE role = 'admin'").run();
  }
  res.json(getSuperStatusPayload());
});

// Only Super Admin can kick all active regular admins out immediately
app.post('/api/super/admins/kick', requireSuperAdmin, (_req, res) => {
  const result = db.prepare("DELETE FROM admin_sessions WHERE role = 'admin'").run();
  res.json({
    kickedCount: Number(result.changes || 0),
    ...getSuperStatusPayload(),
  });
});

// Only Super Admin can close or reopen the public site
app.put('/api/super/site-status', requireSuperAdmin, (req, res) => {
  const body = req.body || {};
  const now = new Date().toISOString();
  const stmt = db.prepare(
    'INSERT OR REPLACE INTO site_settings (key, value, updated_at) VALUES (?, ?, ?)'
  );

  if (typeof body.siteClosed === 'boolean') {
    stmt.run('siteClosed', body.siteClosed ? 'true' : 'false', now);
  }
  if (typeof body.siteClosedMessageFa === 'string') {
    stmt.run('siteClosedMessageFa', body.siteClosedMessageFa, now);
  }
  if (typeof body.siteClosedMessageEn === 'string') {
    stmt.run('siteClosedMessageEn', body.siteClosedMessageEn, now);
  }

  res.json({
    ...getSuperStatusPayload(),
    siteSettings: getAllPublicData().siteSettings,
  });
});

// ==================== ADMIN + SUPER ADMIN ENDPOINTS ====================
app.put('/api/admin/rooms/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  const existing = db.prepare('SELECT * FROM rooms WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Room not found' });
  }

  const body = req.body || {};
  const nightlyRate =
    typeof body.nightlyRate === 'number' && Number.isFinite(body.nightlyRate) && body.nightlyRate >= 0
      ? Math.round(body.nightlyRate)
      : existing.nightly_rate;

  let extraGuestRate = existing.extra_guest_rate;
  if (body.extraGuestRate === null) {
    extraGuestRate = null;
  } else if (typeof body.extraGuestRate === 'number' && Number.isFinite(body.extraGuestRate) && body.extraGuestRate >= 0) {
    extraGuestRate = Math.round(body.extraGuestRate);
  }

  const baseGuests =
    typeof body.baseGuests === 'number' && body.baseGuests >= 1
      ? Math.round(body.baseGuests)
      : existing.base_guests;

  const maxGuests =
    typeof body.maxGuests === 'number' && body.maxGuests >= 1
      ? Math.round(body.maxGuests)
      : existing.max_guests;

  const subtitleFa =
    typeof body.subtitleFa === 'string' ? body.subtitleFa : existing.subtitle_fa;
  const subtitleEn =
    typeof body.subtitleEn === 'string' ? body.subtitleEn : existing.subtitle_en;

  const available =
    typeof body.available === 'boolean' ? (body.available ? 1 : 0) : existing.available;

  const now = new Date().toISOString();

  db.prepare(
    `UPDATE rooms
     SET nightly_rate = ?, extra_guest_rate = ?, base_guests = ?, max_guests = ?,
         subtitle_fa = ?, subtitle_en = ?, available = ?, updated_at = ?
     WHERE id = ?`
  ).run(
    nightlyRate,
    extraGuestRate,
    baseGuests,
    maxGuests,
    subtitleFa,
    subtitleEn,
    available,
    now,
    id
  );

  res.json({
    id,
    room: {
      nightlyRate,
      extraGuestRate,
      baseGuests,
      maxGuests,
      subtitleFa,
      subtitleEn,
      available: Boolean(available),
    },
  });
});

app.post('/api/admin/rooms/reset', requireAdmin, (_req, res) => {
  resetRoomsTable();
  res.json({ rooms: getAllPublicData().rooms });
});

app.put('/api/admin/cafe/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  const existing = db.prepare('SELECT * FROM cafe_items WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Café item not found' });
  }

  const body = req.body || {};
  let image = existing.image;
  if ('image' in body) {
    image = body.image ? String(body.image) : null;
  }

  let price = existing.price;
  if ('price' in body) {
    if (body.price === null || body.price === '') {
      price = null;
    } else if (typeof body.price === 'number' && Number.isFinite(body.price) && body.price >= 0) {
      price = Math.round(body.price);
    }
  }

  const available =
    typeof body.available === 'boolean' ? (body.available ? 1 : 0) : existing.available;

  const now = new Date().toISOString();

  db.prepare(
    'UPDATE cafe_items SET image = ?, price = ?, available = ?, updated_at = ? WHERE id = ?'
  ).run(image, price, available, now, id);

  res.json({
    id,
    cafeItem: {
      image: image || undefined,
      price,
      available: Boolean(available),
    },
  });
});

app.post('/api/admin/cafe/:id/photo', requireAdmin, upload.single('photo'), (req, res) => {
  const { id } = req.params;
  const existing = db.prepare('SELECT * FROM cafe_items WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Café item not found' });
  }
  if (!req.file) {
    return res.status(400).json({ error: 'No image file uploaded' });
  }

  const imageUrl = `/uploads/cafe/${req.file.filename}`;
  const now = new Date().toISOString();
  db.prepare('UPDATE cafe_items SET image = ?, updated_at = ? WHERE id = ?').run(imageUrl, now, id);

  res.json({ id, image: imageUrl });
});

app.post('/api/admin/cafe/reset', requireAdmin, (_req, res) => {
  resetCafeTable();
  res.json({ cafeItems: getAllPublicData().cafeItems });
});

app.put('/api/admin/settings', requireAdmin, (req, res) => {
  const body = req.body || {};
  const allowedKeys = [
    'hotelHoursFa',
    'hotelHoursEn',
    'cafeHoursFa',
    'cafeHoursEn',
    'phoneLandline',
    'phoneMobile',
    'addressFa',
    'addressEn',
    'latitude',
    'longitude',
  ];
  const now = new Date().toISOString();
  const stmt = db.prepare(
    'INSERT OR REPLACE INTO site_settings (key, value, updated_at) VALUES (?, ?, ?)'
  );

  for (const key of allowedKeys) {
    if (key in body && body[key] !== undefined && body[key] !== null) {
      stmt.run(key, String(body[key]), now);
    }
  }

  res.json({ siteSettings: getAllPublicData().siteSettings });
});

app.post('/api/admin/settings/reset', requireAdmin, (_req, res) => {
  resetSettingsTable();
  res.json({ siteSettings: getAllPublicData().siteSettings });
});

// Serve built frontend in production when dist exists
if (fs.existsSync(FRONTEND_DIST)) {
  app.use(express.static(FRONTEND_DIST));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
      return next();
    }
    res.sendFile(path.join(FRONTEND_DIST, 'index.html'));
  });
}

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(400).json({ error: err.message || 'Bad request' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Motamedi House backend running on http://localhost:${PORT} (DB: ${DB_PATH})`);
});

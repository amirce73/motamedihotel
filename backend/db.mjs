import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
fs.mkdirSync(DATA_DIR, { recursive: true });

export const DB_PATH = path.join(DATA_DIR, 'motamedi.db');
export const db = new DatabaseSync(DB_PATH);

db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

db.exec(`
  CREATE TABLE IF NOT EXISTS rooms (
    id TEXT PRIMARY KEY,
    nightly_rate INTEGER NOT NULL,
    extra_guest_rate INTEGER,
    base_guests INTEGER NOT NULL,
    max_guests INTEGER NOT NULL,
    subtitle_fa TEXT NOT NULL,
    subtitle_en TEXT NOT NULL,
    available INTEGER NOT NULL DEFAULT 1,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS cafe_items (
    id TEXT PRIMARY KEY,
    image TEXT,
    price INTEGER,
    available INTEGER NOT NULL DEFAULT 1,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS site_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS admin_sessions (
    token TEXT PRIMARY KEY,
    role TEXT NOT NULL DEFAULT 'admin',
    created_at TEXT NOT NULL,
    expires_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS auth_config (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
`);

// Safe migration if admin_sessions existed without `role` column
const sessionColumns = db.prepare('PRAGMA table_info(admin_sessions)').all();
if (!sessionColumns.some((col) => col.name === 'role')) {
  db.exec("ALTER TABLE admin_sessions ADD COLUMN role TEXT NOT NULL DEFAULT 'admin';");
}

export function hashPasscode(passcode) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(passcode), salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPasscodeHash(passcode, stored) {
  if (!stored || !stored.includes(':')) return false;
  const [salt, hexHash] = stored.split(':');
  const expected = Buffer.from(hexHash, 'hex');
  const actual = crypto.scryptSync(String(passcode), salt, 64);
  if (actual.length !== expected.length) return false;
  return crypto.timingSafeEqual(actual, expected);
}

const cafeImg = (filename) => `/images/cofeeMenu/${encodeURIComponent(filename)}`;

export const DEFAULT_ROOMS = [
  {
    id: 'negar',
    nightly_rate: 7800000,
    extra_guest_rate: 1500000,
    base_guests: 2,
    max_guests: 4,
    subtitle_fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی',
    subtitle_en: 'A Serene Stay in Authentic Historic Ambiance',
    available: 1,
  },
  {
    id: 'golshan',
    nightly_rate: 5800000,
    extra_guest_rate: 1500000,
    base_guests: 2,
    max_guests: 3,
    subtitle_fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی',
    subtitle_en: 'A Serene Stay in Authentic Historic Ambiance',
    available: 1,
  },
  {
    id: 'pardis',
    nightly_rate: 4800000,
    extra_guest_rate: 1500000,
    base_guests: 2,
    max_guests: 3,
    subtitle_fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی',
    subtitle_en: 'A Serene Stay in Authentic Historic Ambiance',
    available: 1,
  },
  {
    id: 'homa',
    nightly_rate: 6500000,
    extra_guest_rate: 1500000,
    base_guests: 2,
    max_guests: 4,
    subtitle_fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی',
    subtitle_en: 'A Serene Stay in Authentic Historic Ambiance',
    available: 1,
  },
  {
    id: 'orang',
    nightly_rate: 6500000,
    extra_guest_rate: 1500000,
    base_guests: 2,
    max_guests: 4,
    subtitle_fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی',
    subtitle_en: 'A Serene Stay in Authentic Historic Ambiance',
    available: 1,
  },
  {
    id: 'taj',
    nightly_rate: 25000000,
    extra_guest_rate: null,
    base_guests: 1,
    max_guests: 1,
    subtitle_fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی',
    subtitle_en: 'Exclusive Heritage Sanctuary',
    available: 1,
  },
  {
    id: 'mehr',
    nightly_rate: 7800000,
    extra_guest_rate: 1500000,
    base_guests: 2,
    max_guests: 4,
    subtitle_fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی',
    subtitle_en: 'A Serene Stay in Authentic Historic Ambiance',
    available: 1,
  },
  {
    id: 'safavi',
    nightly_rate: 7800000,
    extra_guest_rate: 1500000,
    base_guests: 2,
    max_guests: 4,
    subtitle_fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی',
    subtitle_en: 'A Serene Stay in Authentic Historic Ambiance',
    available: 1,
  },
];

export const DEFAULT_CAFE_ITEMS = [
  { id: 'sh1', image: cafeImg('شربت درد.JPG'), price: null, available: 1 },
  { id: 'sh2', image: cafeImg('شربت دلکش.JPG'), price: null, available: 1 },
  { id: 'sh3', image: cafeImg('شربت افزا.JPG'), price: null, available: 1 },
  { id: 'sh4', image: cafeImg('دوغ و گوشفیل.JPG'), price: null, available: 1 },
  { id: 'sh5', image: cafeImg('شربت ابلیمو.JPG'), price: null, available: 1 },
  { id: 't1', image: cafeImg('چایی آویشن.JPG'), price: null, available: 1 },
  { id: 't2', image: cafeImg('چایی حریزان (چایی ترش).JPG'), price: null, available: 1 },
  { id: 't3', image: cafeImg('مشوان.JPG'), price: null, available: 1 },
  { id: 't4', image: cafeImg('نیسان.JPG'), price: null, available: 1 },
  { id: 't5', image: cafeImg('چای ماسالا.JPG'), price: null, available: 1 },
  { id: 't6', image: cafeImg('شباط (چای سیب).JPG'), price: null, available: 1 },
  { id: 'h1', image: cafeImg('تموز.JPG'), price: null, available: 1 },
  { id: 'h2', image: cafeImg('آذار.JPG'), price: null, available: 1 },
  { id: 'cf1', image: cafeImg('اسپرسو.JPG'), price: null, available: 1 },
  { id: 'cf2', image: cafeImg('اسپرسو.JPG'), price: null, available: 1 },
  { id: 'cf3', image: cafeImg('کاپوچینو.JPG'), price: null, available: 1 },
  { id: 'cf4', image: cafeImg('لاته.JPG'), price: null, available: 1 },
  { id: 'cf5', image: cafeImg('موکا.JPG'), price: null, available: 1 },
  { id: 'cf6', image: cafeImg('آمریکانو.JPG'), price: null, available: 1 },
  { id: 'cf7', image: cafeImg('آیس آمریکانو.JPG'), price: null, available: 1 },
  { id: 'cf8', image: cafeImg('آیس لاته.JPG'), price: null, available: 1 },
  { id: 'cf8b', image: cafeImg('آیس موکا.JPG'), price: null, available: 1 },
  { id: 'cf9', image: cafeImg('قهوه عربی.JPG'), price: null, available: 1 },
  { id: 'cf10', image: cafeImg('قهوه ترک.JPG'), price: null, available: 1 },
  { id: 'cf11', image: cafeImg('شکلات داغ.JPG'), price: null, available: 1 },
  { id: 'ck1', image: null, price: null, available: 1 },
];

export const DEFAULT_SETTINGS = {
  hotelHoursFa: 'همه‌روزه ۱۱:۰۰ صبح تا ۲۰:۰۰ (۸ شب)',
  hotelHoursEn: 'Daily 11:00 AM – 8:00 PM',
  cafeHoursFa: 'همه‌روزه ۱۱:۰۰ صبح تا ۲۰:۰۰ (۸ شب)',
  cafeHoursEn: 'Daily 11:00 AM – 8:00 PM',
  phoneLandline: '031-32653838',
  phoneMobile: '09133600873',
  addressFa: 'اصفهان، هشت‌بهشت غربی، ملک شمالی، کوچه ۳ ملاباشی (خانه معتمدی)',
  addressEn: 'Motamedi House, Alley 3 (Molabashi), Malek Shomali St., West Hasht-Behesht, Isfahan, Iran',
  latitude: 32.6534,
  longitude: 51.6859,
  siteClosed: false,
  siteClosedMessageFa: 'سایت خانه تاریخی معتمدی موقتاً در حال به‌روزرسانی است و به‌زودی در دسترس خواهد بود.',
  siteClosedMessageEn: 'Motamedi Historic House website is temporarily closed for updates and will return shortly.',
};

export function seedDefaults(forceReset = false) {
  const now = new Date().toISOString();

  const roomStmt = db.prepare(
    forceReset
      ? `INSERT OR REPLACE INTO rooms (id, nightly_rate, extra_guest_rate, base_guests, max_guests, subtitle_fa, subtitle_en, available, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
      : `INSERT OR IGNORE INTO rooms (id, nightly_rate, extra_guest_rate, base_guests, max_guests, subtitle_fa, subtitle_en, available, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );

  for (const r of DEFAULT_ROOMS) {
    roomStmt.run(
      r.id,
      r.nightly_rate,
      r.extra_guest_rate,
      r.base_guests,
      r.max_guests,
      r.subtitle_fa,
      r.subtitle_en,
      r.available,
      now
    );
  }

  const cafeStmt = db.prepare(
    forceReset
      ? `INSERT OR REPLACE INTO cafe_items (id, image, price, available, updated_at) VALUES (?, ?, ?, ?, ?)`
      : `INSERT OR IGNORE INTO cafe_items (id, image, price, available, updated_at) VALUES (?, ?, ?, ?, ?)`
  );

  for (const c of DEFAULT_CAFE_ITEMS) {
    cafeStmt.run(c.id, c.image, c.price, c.available, now);
  }

  const settingStmt = db.prepare(
    forceReset
      ? `INSERT OR REPLACE INTO site_settings (key, value, updated_at) VALUES (?, ?, ?)`
      : `INSERT OR IGNORE INTO site_settings (key, value, updated_at) VALUES (?, ?, ?)`
  );

  for (const [key, val] of Object.entries(DEFAULT_SETTINGS)) {
    settingStmt.run(key, String(val), now);
  }

  // Seed initial auth_config cleanly (non-destructive)
  const initialAdminPass = process.env.ADMIN_PASSCODE || '1133';
  const initialSuperPass = process.env.SUPER_ADMIN_PASSCODE || 'super1133';

  const authStmt = db.prepare(
    `INSERT OR IGNORE INTO auth_config (key, value, updated_at) VALUES (?, ?, ?)`
  );
  authStmt.run('admin_passcode_hash', hashPasscode(initialAdminPass), now);
  authStmt.run('super_passcode_hash', hashPasscode(initialSuperPass), now);
  authStmt.run('admin_access_enabled', '1', now);
}

export function getAuthConfig(key) {
  const row = db.prepare('SELECT value FROM auth_config WHERE key = ?').get(key);
  return row ? row.value : null;
}

export function setAuthConfig(key, value) {
  db.prepare('INSERT OR REPLACE INTO auth_config (key, value, updated_at) VALUES (?, ?, ?)').run(
    key,
    String(value),
    new Date().toISOString()
  );
}

export function resetRoomsTable() {
  const now = new Date().toISOString();
  const stmt = db.prepare(
    `INSERT OR REPLACE INTO rooms (id, nightly_rate, extra_guest_rate, base_guests, max_guests, subtitle_fa, subtitle_en, available, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  for (const r of DEFAULT_ROOMS) {
    stmt.run(
      r.id,
      r.nightly_rate,
      r.extra_guest_rate,
      r.base_guests,
      r.max_guests,
      r.subtitle_fa,
      r.subtitle_en,
      r.available,
      now
    );
  }
}

export function resetCafeTable() {
  const now = new Date().toISOString();
  const stmt = db.prepare(
    `INSERT OR REPLACE INTO cafe_items (id, image, price, available, updated_at) VALUES (?, ?, ?, ?, ?)`
  );
  for (const c of DEFAULT_CAFE_ITEMS) {
    stmt.run(c.id, c.image, c.price, c.available, now);
  }
}

export function resetSettingsTable() {
  const now = new Date().toISOString();
  const stmt = db.prepare(
    `INSERT OR REPLACE INTO site_settings (key, value, updated_at) VALUES (?, ?, ?)`
  );
  for (const [key, val] of Object.entries(DEFAULT_SETTINGS)) {
    if (key === 'siteClosed' || key === 'siteClosedMessageFa' || key === 'siteClosedMessageEn') {
      continue;
    }
    stmt.run(key, String(val), now);
  }
}

export function getAllPublicData() {
  const roomRows = db.prepare('SELECT * FROM rooms').all();
  const rooms = {};
  for (const row of roomRows) {
    rooms[row.id] = {
      nightlyRate: Number(row.nightly_rate),
      extraGuestRate: row.extra_guest_rate === null ? null : Number(row.extra_guest_rate),
      baseGuests: Number(row.base_guests),
      maxGuests: Number(row.max_guests),
      subtitleFa: row.subtitle_fa,
      subtitleEn: row.subtitle_en,
      available: Boolean(row.available),
    };
  }

  const cafeRows = db.prepare('SELECT * FROM cafe_items').all();
  const cafeItems = {};
  for (const row of cafeRows) {
    cafeItems[row.id] = {
      image: row.image || undefined,
      price: row.price === null ? null : Number(row.price),
      available: Boolean(row.available),
    };
  }

  const settingRows = db.prepare('SELECT key, value FROM site_settings').all();
  const siteSettings = { ...DEFAULT_SETTINGS };
  for (const row of settingRows) {
    if (row.key === 'latitude' || row.key === 'longitude') {
      const parsed = Number(row.value);
      if (!Number.isNaN(parsed)) siteSettings[row.key] = parsed;
    } else if (row.key === 'siteClosed') {
      siteSettings.siteClosed = row.value === 'true' || row.value === '1';
    } else if (row.key in siteSettings) {
      siteSettings[row.key] = row.value;
    }
  }

  return { rooms, cafeItems, siteSettings };
}

seedDefaults(false);

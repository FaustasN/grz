import Database from 'better-sqlite3'; 
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
const saltRounds = 10;

dotenv.config();
const db = new Database('reservations.db');
// The admin account comes from the environment, never from the code.
const adminUsername = process.env.ADMIN_USERNAME || 'admin';
const adminPassword = process.env.ADMIN_PASSWORD;
const MIN_ADMIN_PASSWORD_LENGTH = 10;

// Enable foreign keys
db.pragma('foreign_keys = ON');
// Automatiškai sukuria lentelę, jei jos dar nėra
db.prepare(`
  CREATE TABLE IF NOT EXISTS reservations (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          phone TEXT NOT NULL,
          reservation_date TEXT NOT NULL,
          service_type TEXT NOT NULL,
          additional_info TEXT,
          created_at TEXT DEFAULT CURRENT_TIMESTAMP,
          reminder_sent INTEGER DEFAULT 0
      );
`).run();
db.prepare(`
    CREATE TABLE IF NOT EXISTS admin (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL
        );
        
  `).run();
  db.prepare(`
    CREATE TABLE IF NOT EXISTS photos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            caption TEXT,
            photo_url TEXT NOT NULL,
            photo_type TEXT NOT NULL,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        );
  `).run();
if (adminPassword && adminPassword.length >= MIN_ADMIN_PASSWORD_LENGTH) {
  // ADMIN_PASSWORD is the source of truth: it creates the admin or replaces its password on every start.
  const hash = await bcrypt.hash(adminPassword, saltRounds);
  db.prepare(`
    INSERT INTO admin (username, password) VALUES (?, ?)
    ON CONFLICT(username) DO UPDATE SET password = excluded.password;
  `).run(adminUsername, hash);
} else {
  console.warn(
    `ADMIN_PASSWORD is not set or is shorter than ${MIN_ADMIN_PASSWORD_LENGTH} characters: ` +
      'no admin account was created or updated. An admin row created by an older version keeps its old password until ADMIN_PASSWORD is set.'
  );
}

export default db;


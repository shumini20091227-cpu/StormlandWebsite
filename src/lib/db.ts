import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

import type { CollegeId } from "@/data/colleges";

const DB_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DB_DIR, "stromlands.db");

let db: Database.Database | null = null;

function initDb(database: Database.Database) {
  database.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL COLLATE NOCASE UNIQUE,
      password_hash TEXT NOT NULL,
      college_id TEXT,
      ceremony_completed INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const columns = database
    .prepare("PRAGMA table_info(users)")
    .all() as { name: string }[];
  const columnNames = new Set(columns.map((column) => column.name));

  if (!columnNames.has("college_id")) {
    database.exec(`ALTER TABLE users ADD COLUMN college_id TEXT`);
  }

  if (!columnNames.has("ceremony_completed")) {
    database.exec(
      `ALTER TABLE users ADD COLUMN ceremony_completed INTEGER NOT NULL DEFAULT 0`
    );
    // Existing accounts already chose a college at register — skip ceremony
    database.exec(
      `UPDATE users SET ceremony_completed = 1 WHERE college_id IS NOT NULL AND college_id != ''`
    );
  }

  database.exec(`
    CREATE TABLE IF NOT EXISTS newsletter_subscribers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL COLLATE NOCASE UNIQUE,
      locale TEXT NOT NULL,
      subscribed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

export function getDb() {
  if (!db) {
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true });
    }
    db = new Database(DB_PATH);
    db.pragma("journal_mode = WAL");
    initDb(db);
  }
  return db;
}

export interface UserRow {
  id: number;
  username: string;
  password_hash: string;
  college_id: CollegeId | string | null;
  ceremony_completed: number;
  created_at: string;
}

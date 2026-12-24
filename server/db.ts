import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { config } from "./config";

mkdirSync(dirname(config.dbPath), { recursive: true });
export const db = new DatabaseSync(config.dbPath);

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS enquiries (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    name         TEXT NOT NULL,
    email        TEXT NOT NULL,
    organization TEXT NOT NULL DEFAULT '',
    phone        TEXT NOT NULL DEFAULT '',
    space        TEXT NOT NULL,
    locations    TEXT NOT NULL DEFAULT '',
    message      TEXT NOT NULL,
    source       TEXT NOT NULL DEFAULT 'website',
    status       TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','qualified','closed')),
    notes        TEXT NOT NULL DEFAULT ''
  );
  CREATE INDEX IF NOT EXISTS idx_enquiries_status ON enquiries(status, created_at);

  -- Privacy-friendly analytics: no IP, no user id, no cookies.
  CREATE TABLE IF NOT EXISTS events (
    id    INTEGER PRIMARY KEY AUTOINCREMENT,
    ts    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    type  TEXT NOT NULL,
    path  TEXT NOT NULL,
    label TEXT NOT NULL DEFAULT ''
  );
  CREATE INDEX IF NOT EXISTS idx_events_type_ts ON events(type, ts);
`);

export type EnquiryRow = {
  id: number; created_at: string; name: string; email: string; organization: string; phone: string;
  space: string; locations: string; message: string; source: string; status: string; notes: string;
};

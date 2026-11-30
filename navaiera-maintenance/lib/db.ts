import { neon } from "@neondatabase/serverless";

/**
 * Returns a query function for the Neon database, or null if DATABASE_URL
 * isn't configured yet. Callers should treat a null return as "DB logging
 * is not set up" and skip the write without failing the request — the
 * database is a backup/system-of-record, not a hard requirement for the
 * site to function (email notifications are the primary channel).
 */
export function getDb() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  return neon(url);
}

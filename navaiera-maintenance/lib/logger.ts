import fs from "fs";
import path from "path";

/**
 * Server-side file logger. Writes newline-delimited JSON to
 * logs/<category>/YYYY-MM-DD.log so entries are both human-readable and
 * machine-parseable.
 *
 * IMPORTANT DEPLOYMENT NOTE:
 * File logging requires a writable filesystem and a long-lived Node process.
 * It works on a VPS (e.g. Hostinger VPS) and in local development. It does
 * NOT work on serverless platforms like Vercel, where the filesystem is
 * read-only and instances are ephemeral — there, writes are skipped and
 * everything falls back to console output, which the platform captures in
 * its own log viewer. Either way this never throws, so logging can't take
 * the site down.
 */

export type LogLevel = "info" | "warn" | "error";
export type LogCategory = "app" | "forms" | "api" | "client";

const LOG_ROOT = path.join(process.cwd(), "logs");

// Cache the writability check so we don't hit the filesystem on every call.
let fileLoggingAvailable: boolean | null = null;

function canWriteFiles(): boolean {
  if (fileLoggingAvailable !== null) return fileLoggingAvailable;
  try {
    fs.mkdirSync(LOG_ROOT, { recursive: true });
    fs.accessSync(LOG_ROOT, fs.constants.W_OK);
    fileLoggingAvailable = true;
  } catch {
    fileLoggingAvailable = false;
  }
  return fileLoggingAvailable;
}

function logFilePath(category: LogCategory): string {
  const date = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  const dir = path.join(LOG_ROOT, category);
  fs.mkdirSync(dir, { recursive: true });
  return path.join(dir, `${date}.log`);
}

/**
 * Strips values that shouldn't be written to disk. We log that a submission
 * happened and whether it succeeded — not the person's contact details.
 *
 * NOTE: "message" is deliberately NOT in this list. In every logging call it
 * holds an *error* message, which is exactly what's needed for debugging.
 * User-written form content is never passed to the logger — if that ever
 * changes, pass it under a key like "userMessage" and add that key here.
 */
const SENSITIVE_KEYS = [
  "email",
  "phone",
  "whatsapp",
  "name",
  "usermessage",
  "password",
  "token",
  "apikey",
  "api_key",
  "authorization",
  "databaseurl",
  "database_url",
];

function redact(meta: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(meta)) {
    if (SENSITIVE_KEYS.includes(k.toLowerCase())) {
      out[k] = "[redacted]";
    } else if (v && typeof v === "object" && !Array.isArray(v)) {
      out[k] = redact(v as Record<string, unknown>);
    } else {
      out[k] = v;
    }
  }
  return out;
}

export function log(
  level: LogLevel,
  category: LogCategory,
  event: string,
  meta: Record<string, unknown> = {}
): void {
  const entry = {
    ts: new Date().toISOString(),
    level,
    category,
    event,
    ...redact(meta),
  };

  const line = JSON.stringify(entry);

  // Always mirror to console — this is what serverless platforms capture.
  if (level === "error") console.error(line);
  else if (level === "warn") console.warn(line);
  else console.log(line);

  if (!canWriteFiles()) return;

  try {
    fs.appendFileSync(logFilePath(category), line + "\n", "utf8");
  } catch {
    // Never let a logging failure break a request. Console output above
    // means the information isn't lost entirely.
  }
}

export const logger = {
  info: (category: LogCategory, event: string, meta?: Record<string, unknown>) =>
    log("info", category, event, meta),
  warn: (category: LogCategory, event: string, meta?: Record<string, unknown>) =>
    log("warn", category, event, meta),
  error: (category: LogCategory, event: string, meta?: Record<string, unknown>) =>
    log("error", category, event, meta),
};

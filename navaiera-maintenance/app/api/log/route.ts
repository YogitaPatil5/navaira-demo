import { NextResponse } from "next/server";
import { logger, type LogLevel } from "@/lib/logger";

export const runtime = "nodejs";

/**
 * Receives log events from the browser (form failures, React errors, etc.)
 * and writes them into the server-side log files. Browsers have no
 * filesystem access, so this endpoint is the bridge.
 *
 * Deliberately tolerant: a malformed logging call should never surface an
 * error to the visitor, so this always returns 200 unless the body is
 * unparseable.
 */

const ALLOWED_LEVELS: LogLevel[] = ["info", "warn", "error"];
const MAX_EVENT_LEN = 200;
const MAX_DETAIL_LEN = 2000;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const payload = (body ?? {}) as Record<string, unknown>;

  const level: LogLevel = ALLOWED_LEVELS.includes(payload.level as LogLevel)
    ? (payload.level as LogLevel)
    : "error";

  const event = String(payload.event ?? "client_event").slice(0, MAX_EVENT_LEN);

  // Only keep a bounded, primitive-only subset of the reported metadata so a
  // client can't bloat the log files with arbitrary payloads.
  const meta: Record<string, unknown> = {};
  const rawMeta = (payload.meta ?? {}) as Record<string, unknown>;
  let count = 0;
  for (const [k, v] of Object.entries(rawMeta)) {
    if (count >= 20) break;
    if (v === null || ["string", "number", "boolean"].includes(typeof v)) {
      meta[k.slice(0, 60)] =
        typeof v === "string" ? v.slice(0, MAX_DETAIL_LEN) : v;
      count++;
    }
  }

  meta.userAgent = (request.headers.get("user-agent") ?? "unknown").slice(0, 300);
  meta.referer = (request.headers.get("referer") ?? "unknown").slice(0, 300);

  logger[level]("client", event, meta);

  return NextResponse.json({ ok: true });
}

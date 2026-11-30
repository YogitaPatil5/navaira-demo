/**
 * Browser-side logging helper. Sends events to /api/log, which writes them
 * into the server's log files.
 *
 * Fire-and-forget by design: logging must never block a user action or
 * surface an error, so every failure here is swallowed silently.
 */

type ClientLogLevel = "info" | "warn" | "error";

function send(level: ClientLogLevel, event: string, meta: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  const body = JSON.stringify({
    level,
    event,
    meta: { ...meta, path: window.location.pathname },
  });

  try {
    // sendBeacon survives page unload, which matters for errors that happen
    // as the user navigates away. Falls back to fetch where unsupported.
    if (navigator.sendBeacon) {
      navigator.sendBeacon("/api/log", new Blob([body], { type: "application/json" }));
      return;
    }
    void fetch("/api/log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Logging must never break the page.
  }
}

export const clientLog = {
  info: (event: string, meta?: Record<string, unknown>) => send("info", event, meta),
  warn: (event: string, meta?: Record<string, unknown>) => send("warn", event, meta),
  error: (event: string, meta?: Record<string, unknown>) => send("error", event, meta),
};

"use client";

import { useEffect } from "react";
import { clientLog } from "@/lib/client-logger";

/**
 * Catches errors thrown in the root layout itself. Because the layout failed,
 * this must render its own <html> and <body> and cannot rely on any of the
 * site's providers, fonts, or shared styling — hence the inline styles.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    clientLog.error("global_error", {
      message: error.message,
      digest: error.digest ?? null,
      stack: error.stack?.slice(0, 1500) ?? null,
    });
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          background: "#fff",
          color: "#0D1B3D",
          padding: "24px",
        }}
      >
        <div style={{ maxWidth: "480px", textAlign: "center" }}>
          <h1 style={{ fontSize: "28px", fontWeight: 700, margin: 0 }}>
            Something went wrong
          </h1>
          <p style={{ marginTop: "12px", color: "#59688A", lineHeight: 1.6 }}>
            We hit an unexpected error and it has been logged. Please try again in a
            moment.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: "24px",
              background: "#0D1B3D",
              color: "#fff",
              border: "none",
              borderRadius: "10px",
              padding: "13px 22px",
              fontSize: "15px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}

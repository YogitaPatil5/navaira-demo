"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw, Home } from "lucide-react";
import { clientLog } from "@/lib/client-logger";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    clientLog.error("page_error", {
      message: error.message,
      digest: error.digest ?? null,
      stack: error.stack?.slice(0, 1500) ?? null,
    });
  }, [error]);

  return (
    <section className="py-20 md:py-28">
      <div className="container-wrap mx-auto max-w-lg text-center">
        <span className="text-[13px] font-bold uppercase tracking-widest text-ink2">
          Something went wrong
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold md:text-4xl">
          This page didn&rsquo;t load properly.
        </h1>
        <p className="mt-4 text-muted">
          Sorry about that — the issue has been logged. You can try again, or head
          back home.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-[47px] items-center justify-center gap-2 rounded-sm bg-brand-navy px-5 text-[15px] font-bold text-white transition-all hover:shadow-md"
          >
            <RefreshCw className="h-4 w-4" />
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[47px] items-center justify-center gap-2 rounded-sm border border-line bg-surface px-5 text-[15px] font-bold text-ink transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <Home className="h-4 w-4" />
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}

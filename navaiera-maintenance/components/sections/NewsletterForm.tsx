"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { validateEmail } from "@/lib/validation";

type Status = "idle" | "loading" | "success" | "error";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const emailError = validateEmail(email);
    if (emailError) {
      setStatus("error");
      setMessage(emailError);
      return;
    }

    setStatus("loading");
    try {
      // TODO: wire up to the real newsletter endpoint (FastAPI) once available.
      await new Promise((resolve) => setTimeout(resolve, 600));
      setStatus("success");
      setMessage("You're subscribed. Welcome aboard!");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex gap-1.5" noValidate>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          aria-label="Your email"
          required
          className="min-w-0 flex-1 rounded-md border border-line bg-surface px-3 py-2.5 text-sm text-ink"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="flex items-center gap-1.5 rounded-md bg-brand-purple px-3 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          {status === "loading" ? "Joining…" : "Join"}
        </button>
      </form>
      <p
        role="status"
        aria-live="polite"
        className={`mt-1.5 min-h-[18px] text-xs font-semibold ${
          status === "error" ? "text-red-500" : "text-brand-green"
        }`}
      >
        {message}
      </p>
    </div>
  );
}

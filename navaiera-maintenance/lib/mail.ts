import { Resend } from "resend";

// RESEND_API_KEY must be set in the environment (see .env.example).
// Falls back to a lazy getter so the app doesn't crash at import time
// if the key isn't set yet (e.g. during local dev before setup).
export function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error(
      "RESEND_API_KEY is not set. Copy .env.example to .env.local and add your Resend API key."
    );
  }
  return new Resend(apiKey);
}

// The address that receives lead notifications. Defaults to the site's
// admin inbox; override with LEADS_TO_EMAIL if you want submissions to
// go somewhere else.
export const LEADS_TO_EMAIL = process.env.LEADS_TO_EMAIL || "info@navaiera.com";

// The "from" address for outgoing notification emails. Resend requires
// this to be on a domain you've verified with them. Until you verify
// navaiera.com, use Resend's shared test sender.
export const LEADS_FROM_EMAIL = process.env.LEADS_FROM_EMAIL || "NavAiEra Website <onboarding@resend.dev>";

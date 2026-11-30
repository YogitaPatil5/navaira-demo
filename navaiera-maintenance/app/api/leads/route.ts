import { NextResponse } from "next/server";
import { getResendClient, LEADS_TO_EMAIL, LEADS_FROM_EMAIL } from "@/lib/mail";
import { getDb } from "@/lib/db";

export const runtime = "nodejs";

type LeadType = "enroll" | "contact" | "enquiry";

interface LeadPayload {
  type: LeadType;
  name?: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
  course?: string;
  interest?: string;
  subject?: string;
  message?: string;
  botcheck?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function subjectFor(payload: LeadPayload) {
  switch (payload.type) {
    case "enroll":
      return `New enrollment request — ${payload.name}`;
    case "enquiry":
      return `${payload.course ?? "Course"} enquiry — ${payload.name}`;
    case "contact":
    default:
      return payload.subject
        ? `Contact form: ${payload.subject}`
        : `New contact form message — ${payload.name}`;
  }
}

function htmlFor(payload: LeadPayload) {
  const rows: [string, string | undefined][] = [
    ["Type", payload.type],
    ["Name", payload.name],
    ["Email", payload.email],
    ["Phone / WhatsApp", payload.phone ?? payload.whatsapp],
    ["Course", payload.course],
    ["Interested in", payload.interest],
    ["Subject", payload.subject],
  ];

  const rowsHtml = rows
    .filter(([, value]) => value)
    .map(
      ([label, value]) =>
        `<tr><td style="padding:4px 12px 4px 0;color:#59688A;font-size:13px;white-space:nowrap;"><b>${label}</b></td><td style="padding:4px 0;font-size:14px;">${value}</td></tr>`
    )
    .join("");

  return `
    <div style="font-family:Arial,sans-serif;color:#0D1B3D;">
      <table>${rowsHtml}</table>
      ${
        payload.message
          ? `<p style="margin-top:16px;white-space:pre-wrap;font-size:14px;">${payload.message}</p>`
          : ""
      }
    </div>
  `;
}

export async function POST(request: Request) {
  let payload: LeadPayload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot — silently accept but do nothing.
  if (payload.botcheck) {
    return NextResponse.json({ ok: true });
  }

  if (!payload.name || !payload.email || !EMAIL_RE.test(payload.email)) {
    return NextResponse.json(
      { ok: false, error: "Please provide your name and a valid email." },
      { status: 400 }
    );
  }

  // Save to the database first — best-effort. If DATABASE_URL isn't set yet,
  // getDb() returns null and we just skip it; the site keeps working on
  // email alone either way.
  try {
    const sql = getDb();
    if (sql) {
      await sql`
        INSERT INTO leads (type, name, email, phone, course, interest, subject, message)
        VALUES (
          ${payload.type},
          ${payload.name},
          ${payload.email},
          ${payload.phone ?? payload.whatsapp ?? null},
          ${payload.course ?? null},
          ${payload.interest ?? null},
          ${payload.subject ?? null},
          ${payload.message ?? null}
        )
      `;
    }
  } catch (dbErr) {
    // Non-fatal — log it, but don't block the email send or fail the request.
    console.error("Lead DB insert failed (non-fatal):", dbErr);
  }

  try {
    const resend = getResendClient();
    const { error } = await resend.emails.send({
      from: LEADS_FROM_EMAIL,
      to: LEADS_TO_EMAIL,
      replyTo: payload.email,
      subject: subjectFor(payload),
      html: htmlFor(payload),
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { ok: false, error: "Failed to send. Please try again or email us directly." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Lead submission error:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong on our end. Please try again shortly." },
      { status: 500 }
    );
  }
}

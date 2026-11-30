# NavAiEra Technologies — Next.js Migration (Phase 1 + 2 + 3, complete)

Migration from the static `navaiera-site-launch-ready` HTML/CSS/JS project to
a production-grade Next.js 15 + TypeScript + Tailwind app.

**Status: all pages from the original site are now live.** `npm install &&
npm run build` succeeds on all 18 routes — TypeScript strict, ESLint (zero
warnings), and static generation all pass.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Pages

**Marketing pages** (shared Navbar/Footer/design-system):

- `/` — Home (Hero only — the original's other homepage sections were empty
  placeholders in the source; nothing invented)
- `/about`, `/services`, `/courses` (hub), `/faq`, `/blog`, `/contact`
  (real form, posts to the original's Google Apps Script endpoint)
- `/courses/project-based-learning` — "coming soon" detail page

**Course syllabus pages** (own template, see below):

- `/courses/generative-ai` — 14 modules + capstone
- `/courses/machine-learning` — 16 modules across 5 phases + capstone
- `/courses/python-programming` — 22 modules across 7 phases
- `/courses/data-science` — 28 modules across 7 phases (widest-scope course)

**Global, on every page:** Enroll modal (`lib/enroll-modal.tsx` +
`components/sections/EnrollModal.tsx` — every "Enroll now" button opens this
instead of navigating, matching the original's `data-enroll` behavior) and a
floating WhatsApp button (`components/ui/WhatsAppButton.tsx`).

## Architecture

```
app/                        routes (App Router)
components/
  layout/                    Navbar, Footer
  sections/                  page sections + the course syllabus template
  ui/                        Button, EnrollButton, ThemeToggle, WhatsAppButton
constants/
  nav.ts, site.ts, courses.ts   structured content — not hardcoded markup
  course-why.ts                shared "why this course" content (identical
                                across all 4 syllabus pages in the original)
  courses-data/*.ts            per-course syllabus content (hero, curriculum,
                                skills, FAQ) — one file per course
lib/                          theme-provider.tsx, enroll-modal.tsx, utils.ts
types/                        shared TypeScript types, incl. course-syllabus.ts
public/
  brand/                       logo assets
  images/                      photography extracted from inline base64
```

## The course syllabus pages, specifically

The 4 real course detail pages are structurally different from the rest of
the site — standalone syllabus documents with their own embedded styles and
theme script in the original, not built from the shared component system at
all. They're now built on one reusable template:

- `types/course-syllabus.ts` — the data schema every course fills in (hero
  stats, overview, learn points, curriculum modules, skills, FAQs, CTA)
- `components/sections/CourseSyllabus.tsx` — hero, a **true sliding carousel**
  (`SyllabusCarousel.tsx`) for Overview / What You'll Learn / Curriculum /
  Why This Course / Skills — dots + prev/next arrows + auto-advance every 6s,
  matching the original's `gcarousel` — an interactive curriculum browser
  (`CurriculumBrowser.tsx`, click a module to see its topics), an enquiry
  form (`EnquiryForm.tsx`, mailto-based like the original), FAQ accordion,
  and closing CTA
- `constants/courses-data/*.ts` — one file per course. Module/topic data for
  Machine Learning, Python Programming, and Data Science was extracted
  **programmatically** from the original page's embedded `MODULES` JavaScript
  array (it was valid JSON), so it's parsed exactly rather than hand-retyped.
  Hero copy, overview text, learn-grid cards, skills pills, and FAQs are
  word-for-word from source across all 4 courses.

**One disclosed simplification:** the original hero had a one-off animated
SVG node-diagram (glowing center emblem, connecting lines). Replaced with a
clean stat row (icons + module count / duration / format) in the same visual
language as the rest of the site, since porting a unique animation that
nothing else reuses wasn't worth the cost. Icons throughout the syllabus
pages are newly assigned (lucide-react) since the originals used one-off
inline SVGs — the content itself is unchanged.

## Design system

Colors, type (Inter + Sora via `next/font/google`), and the 7-stop spectrum
gradient bar are ported from the original `site.css` into
`tailwind.config.ts` + `app/globals.css`, with light/dark mode (persisted,
no flash of wrong theme on load).

## Setting up form notifications (do this before launch)

All three lead sources — the Enroll modal, the Contact page form, and each
course page's Enquiry form — now post to a single API route,
`app/api/leads/route.ts`, which emails you via [Resend](https://resend.com)
and returns a real success/failure response to the browser (the original
static site posted to Google Apps Script with `no-cors`, which meant the
frontend could never actually detect a failed submission — that's fixed now).

To go live:

1. Create a free Resend account at resend.com (3,000 emails/month, no
   credit card needed to start).
2. Generate an API key (Dashboard → API Keys).
3. Copy `.env.example` to `.env.local` and paste the key into
   `RESEND_API_KEY`.
4. That's it for launch — emails will arrive at
   `info@navaiera.com` (or whatever you set
   `LEADS_TO_EMAIL` to) using Resend's shared sending domain.
5. When you're ready for a more professional "from" address, verify
   `navaieratechnologies.com` in the Resend dashboard and set
   `LEADS_FROM_EMAIL` to something like
   `NavAiEra <hello@navaieratechnologies.com>`.

**On deploy** (Vercel, or wherever you host): set `RESEND_API_KEY` (and
optionally `LEADS_TO_EMAIL` / `LEADS_FROM_EMAIL`) as environment variables
in your hosting dashboard — `.env.local` is gitignored and never deployed.

**Tracking without a database (for now):** every submission lands in your
inbox as a formatted email with a `Reply-To` set to the submitter's address,
so you can just hit reply. If you later want a searchable record — a real
"leads" table you can query, filter, or build an admin view on top of — that's
a natural next step once the Neon Postgres setup for the LMS is in place; the
API route is already isolated so adding a database write is a small addition,
not a rewrite.

**Not yet wired:** the footer newsletter signup (`NewsletterForm.tsx`) is
still a UI-only stub — it doesn't send anywhere yet. Low priority until
there's an actual newsletter to send.

## "Live AI Updates" on the Blog page (works with zero setup)

The Blog page pulls recent AI news/research from free, no-key sources —
**arXiv** (research papers, cs.AI/cs.LG/cs.CL), **Hacker News** (via the free
Algolia search API), and RSS feeds from **Hugging Face, Google DeepMind, and
OpenAI's blogs**. No paid APIs, no database, no cron jobs, no setup required.

It works like this: the Blog page fetches fresh results from all sources
directly, but Next.js caches that result for a week (`export const
revalidate = 604800` in `app/blog/page.tsx`) — so real visitors never wait
on live external requests, and the sources only get hit roughly once a week
regardless of traffic. When you're ready for daily updates instead of
weekly, change that one number to `86400` (one day) and redeploy — nothing
else changes.

If a source is slow or down when the page happens to regenerate, that
source's items are just skipped for that cycle (each source is wrapped in
its own try/catch) — the page still renders fine with whatever the other
sources returned.

## Validation & error handling

All four forms (Contact, Enroll modal, course Enquiry, newsletter) validate
through one shared module, `lib/validation.ts`, so the rules stay consistent:

| Field | Rules |
|---|---|
| Name | Required, 2–100 chars, must contain a letter |
| Email | Required, valid format with a real TLD, max 254 chars |
| Phone | 7–15 digits after stripping spaces/dashes/`+` |
| Subject | Required, 3–150 chars (Contact only) |
| Message | Required + min 10 chars on Contact; optional elsewhere |

Invalid fields get a red border, an inline message beneath them, and
`aria-invalid` for screen readers.

**Note:** this is client-side validation. It stops genuine user mistakes but
not a bot posting directly to the Apps Script URL. If spam becomes a real
problem, add matching validation inside the Apps Script itself.

Error boundaries are in place at every level: `app/error.tsx` (page errors),
`app/global-error.tsx` (root layout failures), and `app/not-found.tsx` (404s).

## Logging

`lib/logger.ts` writes newline-delimited JSON to `logs/<category>/YYYY-MM-DD.log`,
split into four categories: `app`, `forms`, `api`, and `client`.

Browsers can't write files, so client-side events (form submissions, failures,
React errors) POST to `/api/log`, which writes them server-side. That's what
`lib/client-logger.ts` does.

**Deployment constraint worth knowing:** file logging needs a writable
filesystem and a long-lived Node process. It works on a **VPS** (e.g.
Hostinger VPS) and in local dev. On **Vercel** the filesystem is read-only and
instances are ephemeral, so file writes are skipped — everything still goes to
`console`, which Vercel captures in its own log viewer. The logger detects
this automatically and never throws either way.

Contact details are redacted before anything is written — logs record *that* a
submission happened and whether it succeeded, never the person's name, email,
or phone. `logs/` is gitignored.

To read logs on a VPS:
```bash
tail -f logs/client/$(date +%F).log     # live client errors
cat logs/forms/$(date +%F).log          # today's form activity
grep '"level":"error"' logs/**/*.log    # all errors
```

## Known limitations / notes for whoever deploys this

- Fonts are fetched from Google Fonts at build time — if your build
  environment has restricted network access, `next build` will fail on the
  font fetch specifically; everything else is independent of that.
- No automated tests yet. Recommend adding at least smoke tests for the
  three form-submission flows before this goes to production traffic.

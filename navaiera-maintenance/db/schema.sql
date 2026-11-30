-- Run this once in your Neon project's SQL Editor before setting DATABASE_URL.
-- This is the single table backing lead tracking (Enroll modal, Contact form,
-- and course Enquiry forms all write here via app/api/leads/route.ts).

CREATE TABLE leads (
  id SERIAL PRIMARY KEY,
  type TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  course TEXT,
  interest TEXT,
  subject TEXT,
  message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Handy query for browsing recent leads in Neon's SQL Editor:
-- SELECT * FROM leads ORDER BY created_at DESC;

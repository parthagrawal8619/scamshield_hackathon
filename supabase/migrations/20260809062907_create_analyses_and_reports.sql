/*
# Create analyses and reports tables for ScamShield

ScamShield is a no-auth, single-tenant educational scam-detection app. Any visitor
can run a scam analysis and submit a scam report; the results are stored so the
public dashboard can surface aggregate safety stats and recent analyses. There is
no sign-in flow, so all policies are scoped to `anon, authenticated` and the data
is intentionally shared/public.

1. New Tables

- `analyses`
  - `id` (uuid, primary key)
  - `input_type` (text) — "message" | "url" | "screenshot"
  - `input_text` (text) — the pasted message or URL (truncated/normalized before insert)
  - `risk_score` (integer 0-100)
  - `risk_level` (text) — "SAFE" | "SUSPICIOUS" | "HIGH RISK" | "CRITICAL"
  - `scam_type` (text) — e.g. "Phishing / Fake KYC"
  - `red_flags` (jsonb) — array of {title, description, severity}
  - `recommendations` (jsonb) — array of strings
  - `summary` (text) — one-line risk summary
  - `created_at` (timestamptz, default now())

- `reports`
  - `id` (uuid, primary key)
  - `category` (text) — e.g. "Phishing", "UPI Scam"
  - `message` (text) — the suspicious message text
  - `url` (text) — suspicious URL (optional)
  - `description` (text) — user description (optional)
  - `created_at` (timestamptz, default now())

2. Security

- RLS enabled on both tables.
- All four CRUD verbs allowed for `anon, authenticated` because the app has no
  sign-in flow and the data is intentionally public/shared (community safety feed).

3. Important notes

- No `user_id` column — no auth flow exists.
- Frontend never stores raw passwords/OTPs/PINs; the UI actively warns users not
  to paste them. `input_text` is expected to be message/URL text only.
*/

CREATE TABLE IF NOT EXISTS analyses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  input_type text NOT NULL,
  input_text text NOT NULL,
  risk_score integer NOT NULL,
  risk_level text NOT NULL,
  scam_type text NOT NULL,
  red_flags jsonb NOT NULL DEFAULT '[]'::jsonb,
  recommendations jsonb NOT NULL DEFAULT '[]'::jsonb,
  summary text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE analyses ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_analyses" ON analyses;
CREATE POLICY "anon_select_analyses" ON analyses FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_analyses" ON analyses;
CREATE POLICY "anon_insert_analyses" ON analyses FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_analyses" ON analyses;
CREATE POLICY "anon_update_analyses" ON analyses FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_analyses" ON analyses;
CREATE POLICY "anon_delete_analyses" ON analyses FOR DELETE
  TO anon, authenticated USING (true);

CREATE TABLE IF NOT EXISTS reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL,
  message text NOT NULL DEFAULT '',
  url text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE reports ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_reports" ON reports;
CREATE POLICY "anon_select_reports" ON reports FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_reports" ON reports;
CREATE POLICY "anon_insert_reports" ON reports FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_reports" ON reports;
CREATE POLICY "anon_update_reports" ON reports FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_reports" ON reports;
CREATE POLICY "anon_delete_reports" ON reports FOR DELETE
  TO anon, authenticated USING (true);

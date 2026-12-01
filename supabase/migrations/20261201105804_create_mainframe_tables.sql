/*
# Create OpenMainframe tables

1. New Tables
- `apps` — the open-source app directory: registered apps (built-in sub-apps and external open-source projects) with name, slug, description, category, repo URL, external URL, type.
- `notes` — simple notes for the built-in Notes sub-app.
- `guestbook` — community board entries for the Community sub-app.
2. Security
- Enable RLS on all three tables; the site has no sign-in, so data is intentionally public/shared: policies allow anon + authenticated CRUD.
- Grant CRUD to anon + authenticated so the Data API can reach the tables.
3. Notes
- The `apps` table is seeded in a separate migration so inserts reference stable slugs.
*/

CREATE TABLE IF NOT EXISTS apps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  description text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'general',
  type text NOT NULL DEFAULT 'external' CHECK (type IN ('builtin', 'external')),
  repo_url text,
  external_url text,
  icon text NOT NULL DEFAULT 'AppWindow',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL DEFAULT '',
  body text NOT NULL DEFAULT '',
  color text NOT NULL DEFAULT 'emerald',
  pinned boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS guestbook (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT 'Anonymous',
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE apps ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE guestbook ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON apps, notes, guestbook TO anon, authenticated;

DROP POLICY IF EXISTS "public_read_apps" ON apps;
CREATE POLICY "public_read_apps" ON apps FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_insert_apps" ON apps;
CREATE POLICY "public_insert_apps" ON apps FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_update_apps" ON apps;
CREATE POLICY "public_update_apps" ON apps FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "public_delete_apps" ON apps;
CREATE POLICY "public_delete_apps" ON apps FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_read_notes" ON notes;
CREATE POLICY "public_read_notes" ON notes FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_insert_notes" ON notes;
CREATE POLICY "public_insert_notes" ON notes FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_update_notes" ON notes;
CREATE POLICY "public_update_notes" ON notes FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "public_delete_notes" ON notes;
CREATE POLICY "public_delete_notes" ON notes FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_read_guestbook" ON guestbook;
CREATE POLICY "public_read_guestbook" ON guestbook FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_insert_guestbook" ON guestbook;
CREATE POLICY "public_insert_guestbook" ON guestbook FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_update_guestbook" ON guestbook;
CREATE POLICY "public_update_guestbook" ON guestbook FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "public_delete_guestbook" ON guestbook;
CREATE POLICY "public_delete_guestbook" ON guestbook FOR DELETE TO anon, authenticated USING (true);

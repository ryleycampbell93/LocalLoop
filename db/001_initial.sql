-- LocalLoop initial schema. Apply to a dedicated database only.
BEGIN;
CREATE TABLE profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_subject text NOT NULL UNIQUE,
  display_name text NOT NULL CHECK (char_length(display_name) BETWEEN 1 AND 80),
  town text NOT NULL CHECK (char_length(town) BETWEEN 1 AND 120),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE listings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL REFERENCES profiles(id),
  kind text NOT NULL CHECK (kind IN ('need','offer')),
  title text NOT NULL CHECK (char_length(title) BETWEEN 1 AND 120),
  description text NOT NULL CHECK (char_length(description) BETWEEN 1 AND 5000),
  exchange text NOT NULL CHECK (char_length(exchange) BETWEEN 1 AND 5000),
  category text NOT NULL CHECK (char_length(category) BETWEEN 1 AND 100),
  town text NOT NULL CHECK (char_length(town) BETWEEN 1 AND 120),
  origin text,
  destination text,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active','closed','hidden')),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX listings_browse_idx ON listings (status, town, category, created_at DESC);
CREATE INDEX listings_owner_idx ON listings (owner_id);
-- No client access until authenticated server-side authorization is implemented.
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE listings ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON profiles, listings FROM PUBLIC;
COMMIT;

BEGIN;
CREATE TABLE directory_entries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 owner_id uuid REFERENCES profiles(id),
 name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 120),
 kind text NOT NULL CHECK (kind IN ('business','service','producer','farm_gate','atm')),
 town text NOT NULL CHECK (char_length(town) BETWEEN 1 AND 120),
 description text NOT NULL DEFAULT '' CHECK (char_length(description) <= 2000),
 cash_accepted boolean,
 card_accepted boolean,
 bank_transfer_accepted boolean,
 cash_out_available boolean,
 barter_welcome boolean,
 public_location_consent_at timestamptz,
 public_lat double precision CHECK (public_lat BETWEEN -90 AND 90),
 public_lon double precision CHECK (public_lon BETWEEN -180 AND 180),
 source_url text,
 status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','published','hidden')),
 updated_at timestamptz NOT NULL DEFAULT now(),
 CHECK ((public_lat IS NULL) = (public_lon IS NULL)),
 CHECK (public_lat IS NULL OR public_location_consent_at IS NOT NULL),
 CHECK (kind <> 'atm' OR source_url IS NOT NULL)
);
CREATE INDEX directory_browse_idx ON directory_entries(status, town, kind);
ALTER TABLE directory_entries ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON directory_entries FROM PUBLIC;
-- No runtime access until ownership and moderation policies are implemented.
-- NULL payment flags mean unknown; these flags never authorize payments.
COMMIT;

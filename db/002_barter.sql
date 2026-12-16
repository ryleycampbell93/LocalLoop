BEGIN;
CREATE TABLE barter_offers (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 listing_id uuid NOT NULL REFERENCES listings(id),
 sender_id uuid NOT NULL REFERENCES profiles(id),
 recipient_id uuid NOT NULL REFERENCES profiles(id),
 terms text NOT NULL CHECK (char_length(terms) BETWEEN 1 AND 5000),
 status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','accepted','declined','withdrawn')),
 created_at timestamptz NOT NULL DEFAULT now(),
 CHECK (sender_id <> recipient_id)
);
CREATE TABLE barter_messages (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 offer_id uuid NOT NULL REFERENCES barter_offers(id),
 sender_id uuid NOT NULL REFERENCES profiles(id),
 body text NOT NULL CHECK (char_length(body) BETWEEN 1 AND 5000),
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE barter_agreements (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 offer_id uuid NOT NULL REFERENCES barter_offers(id),
 version integer NOT NULL CHECK (version > 0),
 terms text NOT NULL CHECK (char_length(terms) BETWEEN 1 AND 10000),
 sender_accepted_at timestamptz,
 recipient_accepted_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE (offer_id, version)
);
CREATE INDEX barter_offers_sender_idx ON barter_offers(sender_id);
CREATE INDEX barter_offers_recipient_idx ON barter_offers(recipient_id);
CREATE INDEX barter_messages_offer_idx ON barter_messages(offer_id, created_at);
ALTER TABLE barter_offers ENABLE ROW LEVEL SECURITY;
ALTER TABLE barter_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE barter_agreements ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON barter_offers, barter_messages, barter_agreements FROM PUBLIC;
-- Runtime access remains denied until authenticated participant policies are implemented.
COMMIT;

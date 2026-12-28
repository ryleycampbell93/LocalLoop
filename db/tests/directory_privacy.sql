-- Run on a disposable database after migrations 001-004.
BEGIN;
DO $$
DECLARE entry uuid;
BEGIN
  INSERT INTO directory_entries(name,kind,town) VALUES ('Test producer','producer','Test') RETURNING id INTO entry;
  IF NOT EXISTS (SELECT 1 FROM directory_entries WHERE id=entry AND status='pending' AND cash_accepted IS NULL AND card_accepted IS NULL AND bank_transfer_accepted IS NULL AND cash_out_available IS NULL AND barter_welcome IS NULL) THEN
    RAISE EXCEPTION 'Unsafe directory defaults';
  END IF;
  BEGIN
    UPDATE directory_entries SET public_lat=-36,public_lon=149 WHERE id=entry;
    RAISE EXCEPTION 'Coordinates accepted without consent';
  EXCEPTION WHEN check_violation THEN NULL; END;
  BEGIN
    UPDATE directory_entries SET public_lat=-36,public_location_consent_at=now() WHERE id=entry;
    RAISE EXCEPTION 'Incomplete coordinates accepted';
  EXCEPTION WHEN check_violation THEN NULL; END;
  UPDATE directory_entries SET public_lat=-36,public_lon=149,public_location_consent_at=now() WHERE id=entry;
  BEGIN
    UPDATE directory_entries SET public_location_consent_at=NULL WHERE id=entry;
    RAISE EXCEPTION 'Coordinates retained after consent removal';
  EXCEPTION WHEN check_violation THEN NULL; END;
  UPDATE directory_entries SET public_lat=NULL,public_lon=NULL,public_location_consent_at=NULL WHERE id=entry;
  BEGIN
    INSERT INTO directory_entries(name,kind,town) VALUES ('Test ATM','atm','Test');
    RAISE EXCEPTION 'ATM without source accepted';
  EXCEPTION WHEN check_violation THEN NULL; END;
END $$;
ROLLBACK;

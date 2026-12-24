BEGIN;
-- A recipient must be the owner of the listing being negotiated.
ALTER TABLE listings ADD CONSTRAINT listings_id_owner_unique UNIQUE (id, owner_id);
ALTER TABLE barter_offers ADD CONSTRAINT barter_offer_listing_owner_fk
 FOREIGN KEY (listing_id, recipient_id) REFERENCES listings(id, owner_id);
-- Prevent messages attributed to anyone outside the offer.
CREATE FUNCTION enforce_barter_message_participant() RETURNS trigger
 LANGUAGE plpgsql SET search_path = pg_catalog, public AS $$
BEGIN
 IF NOT EXISTS (SELECT 1 FROM public.barter_offers o
 WHERE o.id = NEW.offer_id AND NEW.sender_id IN (o.sender_id, o.recipient_id)) THEN
 RAISE EXCEPTION 'Message sender must participate in offer' USING ERRCODE = '23514';
 END IF;
 RETURN NEW;
END;
$$;
CREATE TRIGGER barter_message_participant BEFORE INSERT OR UPDATE ON barter_messages
 FOR EACH ROW EXECUTE FUNCTION enforce_barter_message_participant();
-- Freeze participant identities so existing messages cannot be reassigned.
CREATE FUNCTION freeze_barter_offer_identity() RETURNS trigger
 LANGUAGE plpgsql SET search_path = pg_catalog, public AS $$
BEGIN
 IF ROW(NEW.id, NEW.listing_id, NEW.sender_id, NEW.recipient_id)
 IS DISTINCT FROM ROW(OLD.id, OLD.listing_id, OLD.sender_id, OLD.recipient_id) THEN
 RAISE EXCEPTION 'Offer identity is immutable' USING ERRCODE = '23514';
 END IF;
 RETURN NEW;
END;
$$;
CREATE TRIGGER barter_offer_identity BEFORE UPDATE ON barter_offers
 FOR EACH ROW EXECUTE FUNCTION freeze_barter_offer_identity();
-- Agreement terms and existing acceptances cannot be overwritten.
CREATE FUNCTION freeze_barter_agreement_version() RETURNS trigger
 LANGUAGE plpgsql SET search_path = pg_catalog, public AS $$
BEGIN
 IF ROW(NEW.id, NEW.offer_id, NEW.version, NEW.terms, NEW.created_at)
 IS DISTINCT FROM ROW(OLD.id, OLD.offer_id, OLD.version, OLD.terms, OLD.created_at)
 OR (OLD.sender_accepted_at IS NOT NULL AND NEW.sender_accepted_at IS DISTINCT FROM OLD.sender_accepted_at)
 OR (OLD.recipient_accepted_at IS NOT NULL AND NEW.recipient_accepted_at IS DISTINCT FROM OLD.recipient_accepted_at) THEN
 RAISE EXCEPTION 'Agreement version and recorded acceptances are immutable' USING ERRCODE = '23514';
 END IF;
 RETURN NEW;
END;
$$;
CREATE TRIGGER barter_agreement_version BEFORE UPDATE ON barter_agreements
 FOR EACH ROW EXECUTE FUNCTION freeze_barter_agreement_version();
-- These constraints supplement, not replace, authenticated actor authorization.
COMMIT;

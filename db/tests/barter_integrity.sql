-- Run only on a disposable test database after migrations 001-004.
BEGIN;
DO $$
DECLARE a uuid; b uuid; c uuid; l uuid; o uuid; g uuid;
BEGIN
 INSERT INTO profiles(auth_subject,display_name,town) VALUES ('test-'||gen_random_uuid(),'A','Test') RETURNING id INTO a;
 INSERT INTO profiles(auth_subject,display_name,town) VALUES ('test-'||gen_random_uuid(),'B','Test') RETURNING id INTO b;
 INSERT INTO profiles(auth_subject,display_name,town) VALUES ('test-'||gen_random_uuid(),'C','Test') RETURNING id INTO c;
 INSERT INTO listings(owner_id,kind,title,description,exchange,category,town) VALUES(a,'offer','Test','Test','Swap','Test','Test') RETURNING id INTO l;
 BEGIN
 INSERT INTO barter_offers(listing_id,sender_id,recipient_id,terms) VALUES(l,b,c,'Swap');
 RAISE EXCEPTION 'Wrong recipient accepted';
 EXCEPTION WHEN foreign_key_violation THEN NULL; END;
 INSERT INTO barter_offers(listing_id,sender_id,recipient_id,terms) VALUES(l,b,a,'Swap') RETURNING id INTO o;
 BEGIN
 INSERT INTO barter_messages(offer_id,sender_id,body) VALUES(o,c,'Invalid');
 RAISE EXCEPTION 'Nonparticipant accepted';
 EXCEPTION WHEN check_violation THEN NULL; END;
 INSERT INTO barter_messages(offer_id,sender_id,body) VALUES(o,b,'Valid');
 BEGIN
 UPDATE barter_offers SET sender_id=c WHERE id=o;
 RAISE EXCEPTION 'Participant changed';
 EXCEPTION WHEN check_violation THEN NULL; END;
 INSERT INTO barter_agreements(offer_id,version,terms) VALUES(o,1,'Original') RETURNING id INTO g;
 BEGIN
 UPDATE barter_agreements SET terms='Changed' WHERE id=g;
 RAISE EXCEPTION 'Terms overwritten';
 EXCEPTION WHEN check_violation THEN NULL; END;
 UPDATE barter_agreements SET sender_accepted_at=now() WHERE id=g;
 BEGIN
 UPDATE barter_agreements SET sender_accepted_at=NULL WHERE id=g;
 RAISE EXCEPTION 'Acceptance erased';
 EXCEPTION WHEN check_violation THEN NULL; END;
 INSERT INTO barter_agreements(offer_id,version,terms) VALUES(o,2,'Revised');
END $$;
ROLLBACK;

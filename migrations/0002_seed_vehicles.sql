-- Twelve physical cars. Plates are placeholders staff can replace later.
-- Same model reuses one image_key that later UI maps to an existing fleet photo.
-- Swift Dzire has no dedicated photo yet, so it reuses the Aura sedan image.

INSERT INTO vehicles (id, model, plate, seats_label, image_key, active, sort_order) VALUES
  ('veh-dzire-01', 'Swift Dzire', 'TBD-DZIRE-01', '4+1 seats', 'aura', 1, 1),
  ('veh-dzire-02', 'Swift Dzire', 'TBD-DZIRE-02', '4+1 seats', 'aura', 1, 2),
  ('veh-aura-01', 'Hyundai Aura', 'TBD-AURA-01', '4+1 seats', 'aura', 1, 3),
  ('veh-ertiga-01', 'Ertiga', 'TBD-ERTIGA-01', '6-7 seats', 'ertiga', 1, 4),
  ('veh-ertiga-02', 'Ertiga', 'TBD-ERTIGA-02', '6-7 seats', 'ertiga', 1, 5),
  ('veh-ertiga-03', 'Ertiga', 'TBD-ERTIGA-03', '6-7 seats', 'ertiga', 1, 6),
  ('veh-trax-01', 'Force Trax Cruiser', 'TBD-TRAX-01', '9-13 seats', 'tempo-traveller', 1, 7),
  ('veh-trax-02', 'Force Trax Cruiser', 'TBD-TRAX-02', '9-13 seats', 'tempo-traveller', 1, 8),
  ('veh-trax-03', 'Force Trax Cruiser', 'TBD-TRAX-03', '9-13 seats', 'tempo-traveller', 1, 9),
  ('veh-trax-04', 'Force Trax Cruiser', 'TBD-TRAX-04', '9-13 seats', 'tempo-traveller', 1, 10),
  ('veh-traveller-17', 'Traveller', 'TBD-TRAV-17', '17 seater', 'tempo-traveller', 1, 11),
  ('veh-traveller-26', 'Traveller', 'TBD-TRAV-26', '26 seater', 'bus', 1, 12);

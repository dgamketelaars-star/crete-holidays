INSERT INTO availability_blocks (property_id, start_date, end_date, reason)
VALUES
  ((SELECT id FROM properties WHERE is_active = true LIMIT 1), '2026-04-10', '2026-04-15', 'Guest booking'),
  ((SELECT id FROM properties WHERE is_active = true LIMIT 1), '2026-05-01', '2026-05-08', 'Guest booking'),
  ((SELECT id FROM properties WHERE is_active = true LIMIT 1), '2026-06-20', '2026-06-30', 'Owner stay');
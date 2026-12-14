-- Optional sample services. Run after schema.sql, only once.
USE glowbook;

INSERT INTO services (name, description, price, duration) VALUES
  ('Classic manicure', 'Nail shaping, cuticle care and polish.', 35.00, 45),
  ('Haircut and styling', 'Wash, cut and blow-dry.', 50.00, 60),
  ('Relaxing massage', 'Full-body massage with essential oils.', 120.00, 90);

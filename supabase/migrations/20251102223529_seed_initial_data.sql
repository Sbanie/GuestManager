/*
  # Seed Initial Data for Guest Management System
  
  ## Overview
  Seeds the database with:
  1. Two main events (Gala Dinner & March)
  2. Three tier configurations (Platinum, Gold, Silver)
  3. 40 tables for the Gala Dinner event
  
  ## Notes
  - Events are set to 'published' status for immediate use
  - Tables are automatically distributed according to tier specifications
  - All data follows POPIA compliance requirements
*/

-- Insert Events
INSERT INTO events (id, name, event_type, event_date, location, max_capacity, description, status)
VALUES 
  (
    '00000000-0000-0000-0000-000000000001',
    'Business Unite Against GBVF Gala Dinner',
    'gala_dinner',
    '2025-11-28',
    'Johannesburg, South Africa',
    400,
    'An exclusive gala dinner bringing together business leaders, sponsors, and change-makers to unite against Gender-Based Violence and Femicide.',
    'published'
  ),
  (
    '00000000-0000-0000-0000-000000000002',
    'Men Unite Against GBVF March',
    'march',
    '2025-11-29',
    'Soweto, Johannesburg, South Africa',
    5000,
    'A powerful march mobilizing 5,000 men from civil society, faith-based organizations, student groups, Amabutho, and corporate partners to take a stand against GBVF.',
    'published'
  )
ON CONFLICT (id) DO NOTHING;

-- Insert Tiers
INSERT INTO tiers (id, name, display_name, table_start, table_end, total_tables, seats_per_table, color_scheme)
VALUES 
  (
    '10000000-0000-0000-0000-000000000001',
    'platinum',
    'Platinum',
    1,
    10,
    10,
    10,
    '{"primary": "#D4AF37", "secondary": "#000000", "accent": "#FFD700"}'
  ),
  (
    '10000000-0000-0000-0000-000000000002',
    'gold',
    'Gold',
    11,
    30,
    20,
    10,
    '{"primary": "#1E3A8A", "secondary": "#FFFFFF", "accent": "#3B82F6"}'
  ),
  (
    '10000000-0000-0000-0000-000000000003',
    'silver',
    'Silver',
    31,
    40,
    10,
    10,
    '{"primary": "#C0C0C0", "secondary": "#6B7280", "accent": "#9CA3AF"}'
  )
ON CONFLICT (name) DO NOTHING;

-- Insert Tables for Gala Dinner (40 tables total)
-- Platinum tables (1-10)
DO $$
DECLARE
  i INTEGER;
BEGIN
  FOR i IN 1..10 LOOP
    INSERT INTO tables (event_id, tier_id, table_number, capacity, assigned_count)
    VALUES (
      '00000000-0000-0000-0000-000000000001',
      '10000000-0000-0000-0000-000000000001',
      i,
      10,
      0
    )
    ON CONFLICT (event_id, table_number) DO NOTHING;
  END LOOP;
END $$;

-- Gold tables (11-30)
DO $$
DECLARE
  i INTEGER;
BEGIN
  FOR i IN 11..30 LOOP
    INSERT INTO tables (event_id, tier_id, table_number, capacity, assigned_count)
    VALUES (
      '00000000-0000-0000-0000-000000000001',
      '10000000-0000-0000-0000-000000000002',
      i,
      10,
      0
    )
    ON CONFLICT (event_id, table_number) DO NOTHING;
  END LOOP;
END $$;

-- Silver tables (31-40)
DO $$
DECLARE
  i INTEGER;
BEGIN
  FOR i IN 31..40 LOOP
    INSERT INTO tables (event_id, tier_id, table_number, capacity, assigned_count)
    VALUES (
      '00000000-0000-0000-0000-000000000001',
      '10000000-0000-0000-0000-000000000003',
      i,
      10,
      0
    )
    ON CONFLICT (event_id, table_number) DO NOTHING;
  END LOOP;
END $$;

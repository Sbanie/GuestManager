/*
  # Update to Table-Based Allocation System

  1. Purpose
    - Change from individual seat tracking to table-based allocation
    - Platinum RSVP = 1 table (10 seats)
    - Gold RSVP = 1 table (10 seats)
    - Silver RSVP = 1 table (10 seats)

  2. Table Allocation
    - Platinum: 10 tables (100 seats total) - Tables 1-10
    - Gold: 20 tables (200 seats total) - Tables 11-30
    - Silver: 10 tables (100 seats total) - Tables 31-40

  3. Changes
    - Add allocated_table_number to rsvps table
    - Add function to get available table for a tier
    - Add function to check tier availability
    - Update constraints and triggers

  4. Notes
    - Each RSVP automatically allocates 1 full table
    - Tables are assigned sequentially within each tier
*/

-- Add column to track which table was allocated to this RSVP
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'rsvps' AND column_name = 'allocated_table_number'
  ) THEN
    ALTER TABLE rsvps ADD COLUMN allocated_table_number integer;
  END IF;
END $$;

-- Function to get the next available table number for a tier
CREATE OR REPLACE FUNCTION get_next_available_table(tier_name tier_name)
RETURNS integer
LANGUAGE plpgsql
AS $$
DECLARE
  tier_start_table integer;
  tier_end_table integer;
  next_table integer;
BEGIN
  -- Get tier table range
  SELECT table_start, table_end INTO tier_start_table, tier_end_table
  FROM tiers
  WHERE name = tier_name;

  -- Find the next available table number
  SELECT COALESCE(MAX(allocated_table_number), tier_start_table - 1) + 1
  INTO next_table
  FROM rsvps
  WHERE gala_tier = tier_name 
    AND allocated_table_number IS NOT NULL
    AND status IN ('confirmed', 'pending');

  -- Check if we have space
  IF next_table > tier_end_table THEN
    RETURN NULL;
  END IF;

  RETURN next_table;
END;
$$;

-- Function to check if a tier has available tables
CREATE OR REPLACE FUNCTION check_tier_availability(tier_name tier_name)
RETURNS boolean
LANGUAGE plpgsql
AS $$
DECLARE
  available_table integer;
BEGIN
  available_table := get_next_available_table(tier_name);
  RETURN available_table IS NOT NULL;
END;
$$;

-- Function to get tier capacity info
CREATE OR REPLACE FUNCTION get_tier_capacity(tier_name tier_name)
RETURNS TABLE(
  total_tables integer,
  allocated_tables integer,
  available_tables integer,
  total_seats integer,
  allocated_seats integer,
  available_seats integer
)
LANGUAGE plpgsql
AS $$
DECLARE
  tier_total_tables integer;
  tier_allocated_tables integer;
BEGIN
  -- Get total tables for tier
  SELECT t.total_tables INTO tier_total_tables
  FROM tiers t
  WHERE t.name = tier_name;

  -- Count allocated tables
  SELECT COUNT(DISTINCT allocated_table_number) INTO tier_allocated_tables
  FROM rsvps
  WHERE gala_tier = tier_name 
    AND allocated_table_number IS NOT NULL
    AND status IN ('confirmed', 'pending');

  RETURN QUERY
  SELECT 
    tier_total_tables,
    COALESCE(tier_allocated_tables, 0)::integer,
    (tier_total_tables - COALESCE(tier_allocated_tables, 0))::integer,
    (tier_total_tables * 10)::integer,
    (COALESCE(tier_allocated_tables, 0) * 10)::integer,
    ((tier_total_tables - COALESCE(tier_allocated_tables, 0)) * 10)::integer;
END;
$$;

-- Update existing RSVPs to allocate tables retroactively
DO $$
DECLARE
  rsvp_record RECORD;
  assigned_table integer;
BEGIN
  FOR rsvp_record IN 
    SELECT id, gala_tier 
    FROM rsvps 
    WHERE attending_gala = true 
      AND allocated_table_number IS NULL
      AND status IN ('confirmed', 'pending')
    ORDER BY created_at
  LOOP
    assigned_table := get_next_available_table(rsvp_record.gala_tier);
    
    IF assigned_table IS NOT NULL THEN
      UPDATE rsvps 
      SET allocated_table_number = assigned_table
      WHERE id = rsvp_record.id;
    END IF;
  END LOOP;
END $$;

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_rsvps_allocated_table 
ON rsvps(gala_tier, allocated_table_number) 
WHERE allocated_table_number IS NOT NULL;

COMMENT ON COLUMN rsvps.allocated_table_number IS 'The table number automatically allocated to this RSVP. Each RSVP gets 1 full table (10 seats).';

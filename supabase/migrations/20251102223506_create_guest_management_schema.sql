/*
  # Guest Management & RSVP System - Complete Database Schema
  
  ## Overview
  This migration creates a comprehensive event management system for two major events:
  1. Business Unite Against GBVF Gala Dinner (400 guests, 40 tables)
  2. Men Unite Against GBVF March (5,000 participants)
  
  ## New Tables
  
  ### 1. `profiles`
  Extended user profiles linked to auth.users
  - `id` (uuid, FK to auth.users)
  - `full_name` (text)
  - `email` (text)
  - `phone` (text)
  - `organization` (text)
  - `role` (enum: admin, coordinator, checkin_staff, guest)
  - `created_at`, `updated_at` (timestamptz)
  
  ### 2. `events`
  Event master table
  - `id` (uuid, primary key)
  - `name` (text)
  - `event_type` (enum: gala_dinner, march)
  - `event_date` (date)
  - `location` (text)
  - `max_capacity` (integer)
  - `description` (text)
  - `status` (enum: draft, published, ongoing, completed)
  
  ### 3. `tiers`
  Gala dinner tier configuration
  - `id` (uuid, primary key)
  - `name` (enum: platinum, gold, silver)
  - `display_name` (text)
  - `table_start` (integer)
  - `table_end` (integer)
  - `total_tables` (integer)
  - `seats_per_table` (integer, default 10)
  - `color_scheme` (text)
  
  ### 4. `tables`
  Gala dinner table management
  - `id` (uuid, primary key)
  - `event_id` (uuid, FK to events)
  - `tier_id` (uuid, FK to tiers)
  - `table_number` (integer)
  - `capacity` (integer, default 10)
  - `assigned_count` (integer, default 0)
  - `notes` (text)
  
  ### 5. `rsvps`
  Main RSVP registration table
  - `id` (uuid, primary key)
  - `guest_name` (text)
  - `guest_email` (text)
  - `guest_phone` (text)
  - `organization` (text)
  - `attending_gala` (boolean)
  - `attending_march` (boolean)
  - `gala_tier` (enum: platinum, gold, silver, nullable)
  - `march_role` (enum: civil_society, faith_based, student_group, amabutho, corporate, individual, nullable)
  - `delegation_size` (integer)
  - `transport_option` (enum: provided, own, nullable)
  - `dietary_requirements` (text)
  - `status` (enum: pending, confirmed, declined, cancelled)
  - `qr_code` (text, unique)
  - `confirmation_sent_at` (timestamptz)
  - `created_at`, `updated_at` (timestamptz)
  
  ### 6. `table_assignments`
  Maps guests to gala dinner tables
  - `id` (uuid, primary key)
  - `rsvp_id` (uuid, FK to rsvps)
  - `table_id` (uuid, FK to tables)
  - `seat_number` (integer)
  - `assigned_at` (timestamptz)
  - `assigned_by` (uuid, FK to profiles)
  
  ### 7. `check_ins`
  Attendance tracking via QR codes
  - `id` (uuid, primary key)
  - `rsvp_id` (uuid, FK to rsvps)
  - `event_id` (uuid, FK to events)
  - `checked_in_at` (timestamptz)
  - `checked_in_by` (uuid, FK to profiles)
  - `location` (text)
  
  ### 8. `communications`
  Communication log for emails and WhatsApp
  - `id` (uuid, primary key)
  - `rsvp_id` (uuid, FK to rsvps)
  - `type` (enum: email, whatsapp, sms)
  - `template_name` (text)
  - `subject` (text)
  - `content` (text)
  - `sent_at` (timestamptz)
  - `status` (enum: pending, sent, failed, bounced)
  
  ### 9. `audit_logs`
  System activity audit trail
  - `id` (uuid, primary key)
  - `user_id` (uuid, FK to profiles)
  - `action` (text)
  - `table_name` (text)
  - `record_id` (uuid)
  - `old_values` (jsonb)
  - `new_values` (jsonb)
  - `ip_address` (text)
  - `created_at` (timestamptz)
  
  ## Security
  - RLS enabled on all tables
  - Policies for admin, coordinator, checkin_staff, and guest roles
  - POPIA-compliant data access controls
*/

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create custom types/enums
DO $$ BEGIN
  CREATE TYPE user_role AS ENUM ('admin', 'coordinator', 'checkin_staff', 'guest');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE event_type AS ENUM ('gala_dinner', 'march');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE event_status AS ENUM ('draft', 'published', 'ongoing', 'completed');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE tier_name AS ENUM ('platinum', 'gold', 'silver');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE rsvp_status AS ENUM ('pending', 'confirmed', 'declined', 'cancelled');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE march_role AS ENUM ('civil_society', 'faith_based', 'student_group', 'amabutho', 'corporate', 'individual');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE transport_option AS ENUM ('provided', 'own');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE communication_type AS ENUM ('email', 'whatsapp', 'sms');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE communication_status AS ENUM ('pending', 'sent', 'failed', 'bounced');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- 1. Profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  email text UNIQUE NOT NULL,
  phone text,
  organization text,
  role user_role DEFAULT 'guest' NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- 2. Events table
CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  name text NOT NULL,
  event_type event_type NOT NULL,
  event_date date NOT NULL,
  location text NOT NULL,
  max_capacity integer NOT NULL,
  description text,
  status event_status DEFAULT 'draft' NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE events ENABLE ROW LEVEL SECURITY;

-- 3. Tiers table
CREATE TABLE IF NOT EXISTS tiers (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  name tier_name UNIQUE NOT NULL,
  display_name text NOT NULL,
  table_start integer NOT NULL,
  table_end integer NOT NULL,
  total_tables integer NOT NULL,
  seats_per_table integer DEFAULT 10 NOT NULL,
  color_scheme text NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE tiers ENABLE ROW LEVEL SECURITY;

-- 4. Tables table
CREATE TABLE IF NOT EXISTS tables (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id uuid REFERENCES events(id) ON DELETE CASCADE NOT NULL,
  tier_id uuid REFERENCES tiers(id) ON DELETE CASCADE NOT NULL,
  table_number integer NOT NULL,
  capacity integer DEFAULT 10 NOT NULL,
  assigned_count integer DEFAULT 0 NOT NULL,
  notes text,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL,
  UNIQUE(event_id, table_number)
);

ALTER TABLE tables ENABLE ROW LEVEL SECURITY;

-- 5. RSVPs table
CREATE TABLE IF NOT EXISTS rsvps (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  guest_name text NOT NULL,
  guest_email text NOT NULL,
  guest_phone text,
  organization text,
  attending_gala boolean DEFAULT false NOT NULL,
  attending_march boolean DEFAULT false NOT NULL,
  gala_tier tier_name,
  march_role march_role,
  delegation_size integer DEFAULT 1 NOT NULL,
  transport_option transport_option,
  dietary_requirements text,
  status rsvp_status DEFAULT 'pending' NOT NULL,
  qr_code text UNIQUE NOT NULL,
  confirmation_sent_at timestamptz,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT attending_at_least_one CHECK (attending_gala = true OR attending_march = true),
  CONSTRAINT gala_requires_tier CHECK (NOT attending_gala OR gala_tier IS NOT NULL),
  CONSTRAINT march_requires_role CHECK (NOT attending_march OR march_role IS NOT NULL)
);

ALTER TABLE rsvps ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS idx_rsvps_email ON rsvps(guest_email);
CREATE INDEX IF NOT EXISTS idx_rsvps_qr_code ON rsvps(qr_code);
CREATE INDEX IF NOT EXISTS idx_rsvps_status ON rsvps(status);

-- 6. Table Assignments table
CREATE TABLE IF NOT EXISTS table_assignments (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  rsvp_id uuid REFERENCES rsvps(id) ON DELETE CASCADE NOT NULL,
  table_id uuid REFERENCES tables(id) ON DELETE CASCADE NOT NULL,
  seat_number integer,
  assigned_at timestamptz DEFAULT now() NOT NULL,
  assigned_by uuid REFERENCES profiles(id),
  UNIQUE(rsvp_id),
  UNIQUE(table_id, seat_number)
);

ALTER TABLE table_assignments ENABLE ROW LEVEL SECURITY;

-- 7. Check-ins table
CREATE TABLE IF NOT EXISTS check_ins (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  rsvp_id uuid REFERENCES rsvps(id) ON DELETE CASCADE NOT NULL,
  event_id uuid REFERENCES events(id) ON DELETE CASCADE NOT NULL,
  checked_in_at timestamptz DEFAULT now() NOT NULL,
  checked_in_by uuid REFERENCES profiles(id),
  location text,
  UNIQUE(rsvp_id, event_id)
);

ALTER TABLE check_ins ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS idx_check_ins_event ON check_ins(event_id);
CREATE INDEX IF NOT EXISTS idx_check_ins_rsvp ON check_ins(rsvp_id);

-- 8. Communications table
CREATE TABLE IF NOT EXISTS communications (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  rsvp_id uuid REFERENCES rsvps(id) ON DELETE CASCADE NOT NULL,
  type communication_type NOT NULL,
  template_name text NOT NULL,
  subject text,
  content text NOT NULL,
  sent_at timestamptz,
  status communication_status DEFAULT 'pending' NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE communications ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS idx_communications_rsvp ON communications(rsvp_id);
CREATE INDEX IF NOT EXISTS idx_communications_status ON communications(status);

-- 9. Audit Logs table
CREATE TABLE IF NOT EXISTS audit_logs (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES profiles(id),
  action text NOT NULL,
  table_name text NOT NULL,
  record_id uuid,
  old_values jsonb,
  new_values jsonb,
  ip_address text,
  created_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS idx_audit_logs_user ON audit_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_table ON audit_logs(table_name);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON audit_logs(created_at);

-- RLS POLICIES

-- Profiles policies
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Admins can manage all profiles"
  ON profiles FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
  );

-- Events policies
CREATE POLICY "Anyone can view published events"
  ON events FOR SELECT
  USING (status = 'published' OR status = 'ongoing');

CREATE POLICY "Staff can view all events"
  ON events FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid() 
      AND profiles.role IN ('admin', 'coordinator')
    )
  );

CREATE POLICY "Admins can manage events"
  ON events FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
  );

-- Tiers policies
CREATE POLICY "Anyone can view tiers"
  ON tiers FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage tiers"
  ON tiers FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
  );

-- Tables policies
CREATE POLICY "Staff can view tables"
  ON tables FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid() 
      AND profiles.role IN ('admin', 'coordinator', 'checkin_staff')
    )
  );

CREATE POLICY "Coordinators can manage tables"
  ON tables FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid() 
      AND profiles.role IN ('admin', 'coordinator')
    )
  );

-- RSVPs policies
CREATE POLICY "Anyone can create RSVP"
  ON rsvps FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Guests can view own RSVP by email"
  ON rsvps FOR SELECT
  USING (
    guest_email = (SELECT email FROM profiles WHERE id = auth.uid())
    OR
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid() 
      AND profiles.role IN ('admin', 'coordinator', 'checkin_staff')
    )
  );

CREATE POLICY "Staff can view all RSVPs"
  ON rsvps FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid() 
      AND profiles.role IN ('admin', 'coordinator', 'checkin_staff')
    )
  );

CREATE POLICY "Staff can update RSVPs"
  ON rsvps FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid() 
      AND profiles.role IN ('admin', 'coordinator')
    )
  );

-- Table Assignments policies
CREATE POLICY "Staff can view table assignments"
  ON table_assignments FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid() 
      AND profiles.role IN ('admin', 'coordinator', 'checkin_staff')
    )
  );

CREATE POLICY "Coordinators can manage table assignments"
  ON table_assignments FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid() 
      AND profiles.role IN ('admin', 'coordinator')
    )
  );

-- Check-ins policies
CREATE POLICY "Staff can view check-ins"
  ON check_ins FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid() 
      AND profiles.role IN ('admin', 'coordinator', 'checkin_staff')
    )
  );

CREATE POLICY "Check-in staff can create check-ins"
  ON check_ins FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid() 
      AND profiles.role IN ('admin', 'coordinator', 'checkin_staff')
    )
  );

-- Communications policies
CREATE POLICY "Staff can view communications"
  ON communications FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid() 
      AND profiles.role IN ('admin', 'coordinator')
    )
  );

CREATE POLICY "Coordinators can manage communications"
  ON communications FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid() 
      AND profiles.role IN ('admin', 'coordinator')
    )
  );

-- Audit Logs policies
CREATE POLICY "Admins can view audit logs"
  ON audit_logs FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
  );

CREATE POLICY "System can create audit logs"
  ON audit_logs FOR INSERT
  WITH CHECK (true);

-- Trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DO $$ 
BEGIN
  DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
  CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
EXCEPTION
  WHEN others THEN null;
END $$;

DO $$ 
BEGIN
  DROP TRIGGER IF EXISTS update_events_updated_at ON events;
  CREATE TRIGGER update_events_updated_at
    BEFORE UPDATE ON events
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
EXCEPTION
  WHEN others THEN null;
END $$;

DO $$ 
BEGIN
  DROP TRIGGER IF EXISTS update_tables_updated_at ON tables;
  CREATE TRIGGER update_tables_updated_at
    BEFORE UPDATE ON tables
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
EXCEPTION
  WHEN others THEN null;
END $$;

DO $$ 
BEGIN
  DROP TRIGGER IF EXISTS update_rsvps_updated_at ON rsvps;
  CREATE TRIGGER update_rsvps_updated_at
    BEFORE UPDATE ON rsvps
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
EXCEPTION
  WHEN others THEN null;
END $$;

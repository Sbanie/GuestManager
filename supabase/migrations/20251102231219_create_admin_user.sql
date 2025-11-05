/*
  # Create Default Admin User

  1. Purpose
    - Creates a default admin user for initial system access
    - Sets up the profile with admin role

  2. Admin Credentials
    - Email: admin@thegoodmenfoundation.org
    - Password: GoodMen2025!
    - Role: Admin
    - Full Name: System Administrator

  3. Security Notes
    - IMPORTANT: Change this password immediately after first login
    - This is a temporary setup for initial access
    - Password should be changed through Supabase Auth Dashboard or application

  4. Changes
    - Creates auth user with email/password
    - Creates corresponding profile record with admin role
*/

-- Create the admin user in auth.users
-- Note: The password 'GoodMen2025!' will be hashed by Supabase
DO $$
DECLARE
  admin_user_id uuid;
BEGIN
  -- Insert into auth.users (using Supabase's internal structure)
  -- This creates the authentication record
  INSERT INTO auth.users (
    instance_id,
    id,
    aud,
    role,
    email,
    encrypted_password,
    email_confirmed_at,
    recovery_sent_at,
    last_sign_in_at,
    raw_app_meta_data,
    raw_user_meta_data,
    created_at,
    updated_at,
    confirmation_token,
    email_change,
    email_change_token_new,
    recovery_token
  ) VALUES (
    '00000000-0000-0000-0000-000000000000',
    gen_random_uuid(),
    'authenticated',
    'authenticated',
    'admin@thegoodmenfoundation.org',
    crypt('GoodMen2025!', gen_salt('bf')),
    now(),
    now(),
    now(),
    '{"provider":"email","providers":["email"]}',
    '{"full_name":"System Administrator"}',
    now(),
    now(),
    '',
    '',
    '',
    ''
  )
  RETURNING id INTO admin_user_id;

  -- Create the profile for this user
  INSERT INTO profiles (
    id,
    email,
    full_name,
    role
  ) VALUES (
    admin_user_id,
    'admin@thegoodmenfoundation.org',
    'System Administrator',
    'admin'
  );

  RAISE NOTICE 'Admin user created successfully with ID: %', admin_user_id;
END $$;

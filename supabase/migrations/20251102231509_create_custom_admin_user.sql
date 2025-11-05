/*
  # Create Custom Admin User

  1. Purpose
    - Creates admin user with custom credentials
    - Email: info@goodmenfoundation.org
    - Password: AdminCheck@32

  2. Changes
    - Creates auth user with specified email/password
    - Creates corresponding profile record with admin role
*/

DO $$
DECLARE
  admin_user_id uuid;
BEGIN
  -- Insert into auth.users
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
    'info@goodmenfoundation.org',
    crypt('AdminCheck@32', gen_salt('bf')),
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
    'info@goodmenfoundation.org',
    'System Administrator',
    'admin'
  );

  RAISE NOTICE 'Admin user created successfully with ID: %', admin_user_id;
END $$;

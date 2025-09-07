DO $$
DECLARE
  admin_user_id uuid;
  user_exists boolean := false;
BEGIN
  -- Check if admin user already exists
  SELECT id INTO admin_user_id 
  FROM auth.users 
  WHERE email = 'admin@example.com';
  
  IF admin_user_id IS NOT NULL THEN
    user_exists := true;
    RAISE NOTICE 'Admin user already exists with ID: %', admin_user_id;
  ELSE
    -- Create the admin user with all required fields
    INSERT INTO auth.users (
      id,
      instance_id,
      role,
      aud,
      email,
      raw_app_meta_data,
      raw_user_meta_data,
      is_super_admin,
      encrypted_password,
      created_at,
      updated_at,
      last_sign_in_at,
      email_confirmed_at,
      confirmation_sent_at,
      confirmation_token,
      recovery_token,
      email_change_token_new,
      email_change
    ) VALUES (
      gen_random_uuid(),
      '00000000-0000-0000-0000-000000000000',
      'authenticated',
      'authenticated',
      'admin@example.com',
      '{"provider":"email","providers":["email"],"user_type": "admin"}'::jsonb,
      '{}'::jsonb,
      false,
      crypt('Ab123456', gen_salt('bf')),
      now(),
      now(),
      now(),
      now(),
      now(),
      '',
      '',
      '',
      ''
    ) RETURNING id INTO admin_user_id;
    
    RAISE NOTICE 'New admin user created with ID: %', admin_user_id;
    
    -- Create the identity record (required for login to work)
    INSERT INTO auth.identities (
      id,
      provider_id,
      provider,
      user_id,
      identity_data,
      last_sign_in_at,
      created_at,
      updated_at
    ) VALUES (
      admin_user_id,
      admin_user_id,
      'email',
      admin_user_id,
      json_build_object('sub', admin_user_id),
      now(),
      now(),
      now()
    );
    
    RAISE NOTICE 'Identity record created for user ID: %', admin_user_id;
  END IF;
  
  -- Ensure personal account exists (use ON CONFLICT to handle duplicates)
  INSERT INTO basejump.accounts (
    id,
    name,
    primary_owner_user_id,
    personal_account,
    created_at,
    updated_at
  ) VALUES (
    admin_user_id,
    'Admin Account',
    admin_user_id,
    true,
    now(),
    now()
  ) ON CONFLICT (id) DO NOTHING;
  
  -- Ensure user is owner of their personal account
  INSERT INTO basejump.account_user (
    user_id,
    account_id,
    account_role
  ) VALUES (
    admin_user_id,
    admin_user_id,
    'owner'
  ) ON CONFLICT (user_id, account_id) DO NOTHING;
  
  -- Update user metadata if user already existed but wasn't admin
  IF user_exists THEN
    UPDATE auth.users 
    SET raw_user_meta_data = '{"user_type": "admin"}'::jsonb
    WHERE id = admin_user_id
    AND (raw_user_meta_data->>'user_type' IS NULL OR raw_user_meta_data->>'user_type' != 'admin');
  END IF;
  
  RAISE NOTICE 'Admin user setup completed for ID: %', admin_user_id;
  RAISE NOTICE 'Login credentials:';
  RAISE NOTICE 'Email: admin@example.com';
  RAISE NOTICE 'Password: Ab123456';
END $$;


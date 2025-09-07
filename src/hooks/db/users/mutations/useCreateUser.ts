import { useMutation } from '@tanstack/react-query';

import type { Database } from '@/__generated__/database';
import { supabase } from '@/lib/supabase';

type JobSeekerProfile = Database['public']['Tables']['job_seeker_profiles']['Insert'];
type JobSeekerAdmin = Database['public']['Tables']['job_seeker_admin']['Insert'];

type CreateUserData = {
  email: string;
  password: string;
  jobSeekerProfile: JobSeekerProfile;
  jobSeekerAdmin: JobSeekerAdmin;
};

export function useCreateUser() {
  return useMutation({
    mutationFn: async (data: CreateUserData) => {
      // Step 1: Create auth.users record via Edge Function
      const { data: edgeFunctionData, error: edgeFunctionError } = await supabase.functions.invoke(
        'admin-company-management',
        {
          body: {
            action: 'create_user',
            email: data.email,
            password: data.password,
            email_confirm: true,
            user_type: 'job_seeker',
          },
        },
      );

      if (edgeFunctionError) {
        throw new Error(`Failed to create user: ${edgeFunctionError.message}`);
      }

      if (!edgeFunctionData?.data) {
        throw new Error('Failed to create user: No user data returned from Edge Function');
      }

      const userId = edgeFunctionData.data.id;

      // Step 2: Create job_seeker_profiles record
      const profileData = {
        ...data.jobSeekerProfile,
        account_id: userId, // Use userId as account_id (personal account)
        email: data.email,
      };

      const { error: profileError } = await supabase
        .from('job_seeker_profiles')
        .insert(profileData);

      if (profileError) {
        // Clean up auth user if profile creation fails
        try {
          await supabase.functions.invoke('admin-company-management', {
            body: {
              action: 'delete_user',
              user_id: userId,
            },
          });
        } catch (deleteError) {
          console.error('Failed to clean up user after profile creation error:', deleteError);
        }
        throw new Error(`Failed to create job seeker profile: ${profileError.message}`);
      }

      // Step 3: Create job_seeker_admin record
      const adminData = {
        ...data.jobSeekerAdmin,
        account_id: userId, // Use userId as account_id (personal account)
      };

      const { error: adminError } = await supabase
        .from('job_seeker_admin')
        .insert(adminData);

      if (adminError) {
        // Clean up if admin data creation fails
        try {
          await supabase.functions.invoke('admin-company-management', {
            body: {
              action: 'delete_user',
              user_id: userId,
            },
          });
        } catch (deleteError) {
          console.error('Failed to clean up user after admin data creation error:', deleteError);
        }
        throw new Error(`Failed to create job seeker admin data: ${adminError.message}`);
      }

      return { userId, accountId: userId };
    },
  });
}

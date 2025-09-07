import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { QUERY_KEYS } from '@/lib/const';
import { supabase } from '@/lib/supabase';
import { useLanguage } from '@/hooks/useLanguage';

type UpdateUserEmailParams = {
  userId: string;
  email: string;
};

export function useUpdateUserEmail() {
  const { t } = useLanguage();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, email }: UpdateUserEmailParams) => {
      const { data, error } = await supabase.functions.invoke('admin-company-management', {
        body: {
          action: 'email_update',
          user_id: userId,
          email,
        },
      });

      if (error) {
        throw new Error(error.message);
      }

      return data;
    },
    onSuccess: (_, { userId }) => {
      toast.success(t('users.emailUpdateSuccess'));
      // Invalidate related queries
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.jobSeekerProfiles() });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.jobSeekerProfile({ accountId: userId }) });
    },
    onError: (error) => {
      console.error('Error updating user email:', error);
      toast.error(t('users.emailUpdateError'));
    },
  });
}

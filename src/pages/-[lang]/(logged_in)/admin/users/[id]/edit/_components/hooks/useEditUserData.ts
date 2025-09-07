import { useGetJobSeekerAdmin } from '@/hooks/db/job_seeker_admin/queries/useGetJobSeekerAdmin';
import { useGetJobSeekerProfile } from '@/hooks/db/job_seeker_profiles/queries/useGetJobSeekerProfile';

export function useEditUserData(accountId: string) {
  // Fetch user data
  const { data: jobSeekerProfile, isLoading: isLoadingProfile, error: profileError } = useGetJobSeekerProfile(accountId);
  const { data: jobSeekerAdmin, isLoading: isLoadingAdmin, error: adminError } = useGetJobSeekerAdmin(accountId);

  const isLoading = isLoadingProfile || isLoadingAdmin;
  const error = profileError || adminError;

  return {
    jobSeekerProfile,
    jobSeekerAdmin,
    isLoading,
    error,
  };
}

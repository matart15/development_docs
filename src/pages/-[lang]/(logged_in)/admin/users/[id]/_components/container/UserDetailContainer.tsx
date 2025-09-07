import { ErrorUI } from '@/components/container_allowed/ErrorUI';
import { LoadingUI } from '@/components/container_allowed/LoadingUI';

import { useUserDetailData } from '../hooks/useUserDetailData';
import { UserDetailView } from '../ui/UserDetailView';

type UserDetailContainerProps = {
  accountId: string;
};

export function UserDetailContainer({ accountId }: UserDetailContainerProps) {
  // Step 2: Container prepares data, display loading/error, only render form container with good data
  const { jobSeekerProfile, jobSeekerAdmin, isLoading, error } = useUserDetailData(accountId);

  // Handle error state
  if (error) {
    console.error('❌ UserDetailContainer Error:', error);
    return <ErrorUI message="users.error.loadingFailed" />;
  }

  if (isLoading) {
    return <LoadingUI />;
  }

  // Only render detail view when data is ready
  if (!jobSeekerProfile || !jobSeekerAdmin) {
    return <ErrorUI message="users.error.noData" />;
  }

  return <UserDetailView accountId={accountId} jobSeekerProfile={jobSeekerProfile} jobSeekerAdmin={jobSeekerAdmin} />;
}

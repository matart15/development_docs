import { ErrorUI } from '@/components/container_allowed/ErrorUI';
import { LoadingUI } from '@/components/container_allowed/LoadingUI';

import { useEditUserData } from '../hooks/useEditUserData';
import EditUserFormContainer from './EditUserFormContainer';

type EditUserContainerProps = {
  accountId: string;
};

export default function EditUserContainer({ accountId }: EditUserContainerProps) {
  // Load data
  const { jobSeekerProfile, jobSeekerAdmin, isLoading, error } = useEditUserData(accountId);

  // Handle error state
  if (error) {
    console.error('❌ EditUserContainer Error:', error);
    return <ErrorUI message="users.error.loadingFailed" />;
  }

  if (isLoading) {
    return <LoadingUI />;
  }

  // Only render form container when data is ready
  if (!jobSeekerProfile || !jobSeekerAdmin) {
    return <ErrorUI message="users.error.noData" />;
  }

  return <EditUserFormContainer accountId={accountId} jobSeekerProfile={jobSeekerProfile} jobSeekerAdmin={jobSeekerAdmin} />;
}

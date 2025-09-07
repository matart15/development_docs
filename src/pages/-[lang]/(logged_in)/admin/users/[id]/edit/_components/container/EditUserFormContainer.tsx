import type { Database } from '@/__generated__/database';
import { useLanguage } from '@/hooks/useLanguage';

import { useEditUserForm } from '../hooks/useEditUserForm';
import { UserForm } from '../ui/UserForm';

type JobSeekerProfile = Database['public']['Tables']['job_seeker_profiles']['Row'];
type JobSeekerAdmin = Database['public']['Tables']['job_seeker_admin']['Row'];

type EditUserFormContainerProps = {
  accountId: string;
  jobSeekerProfile: JobSeekerProfile;
  jobSeekerAdmin: JobSeekerAdmin;
};

export default function EditUserFormContainer({ accountId, jobSeekerProfile, jobSeekerAdmin }: EditUserFormContainerProps) {
  const { t } = useLanguage();

  // Prepare data for form (remove account_id)
  const preparedData = {
    jobSeekerProfile: (() => {
      const { account_id: _, ...profileData } = jobSeekerProfile;
      return profileData;
    })(),
    jobSeekerAdmin: (() => {
      const { account_id: __, ...adminData } = jobSeekerAdmin;
      return adminData;
    })(),
  };

  // Create form with prepared data
  const { form, onSubmit, fillTestData } = useEditUserForm(accountId, preparedData);

  return (
    <div className="container mx-auto py-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">
          {t('users.editUser')}
        </h1>
      </div>

      <UserForm
        form={form}
        onSubmit={onSubmit}
        isEdit={true}
        fillTestData={fillTestData}
        t={t}
      />
    </div>
  );
}

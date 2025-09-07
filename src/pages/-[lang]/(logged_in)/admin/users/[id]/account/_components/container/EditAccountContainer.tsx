import { ErrorUI } from '@/components/container_allowed/ErrorUI';
import { LoadingUI } from '@/components/container_allowed/LoadingUI';
import { useLanguage } from '@/hooks/useLanguage';

import { useEditAccount } from '../hooks/useEditAccount';
import { AccountForm } from '../ui/AccountForm';
import { EmailUpdateForm } from '../ui/EmailUpdateForm';
import { PasswordUpdateForm } from '../ui/PasswordUpdateForm';

export default function EditAccountContainer() {
  const { t } = useLanguage();
  const {
    accountId,
    jobSeekerProfile,
    isLoading,
    error,
  } = useEditAccount();

  // Early return if no account ID
  if (!accountId) {
    console.error('❌ No account ID provided');
    return <ErrorUI message="users.error.noAccountId" />;
  }

  // Handle error state
  if (error) {
    console.error('❌ EditAccountContainer Error:', error);
    return <ErrorUI message="users.error.loadingFailed" />;
  }

  if (isLoading) {
    return <LoadingUI />;
  }

  // Handle case when no user data is found
  if (!jobSeekerProfile) {
    return <ErrorUI message="users.error.noData" />;
  }

  return (
    <div
      className="container mx-auto py-6 space-y-8"
    >
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold mb-4">{t('accounts.basicInfo')}</h2>
          <AccountForm jobSeekerProfile={jobSeekerProfile} />
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">{t('accounts.emailUpdate')}</h2>
          <EmailUpdateForm accountId={accountId} currentEmail={jobSeekerProfile.email} />
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">{t('accounts.passwordUpdate')}</h2>
          <PasswordUpdateForm />
        </div>
      </div>
    </div>
  );
}

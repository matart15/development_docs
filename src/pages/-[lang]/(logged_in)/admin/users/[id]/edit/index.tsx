import { ErrorUI } from '@/components/container_allowed/ErrorUI';
import { useLanguage } from '@/hooks/useLanguage';

import EditUserContainer from './_components/container/EditUserContainer';

export default function EditUser() {
  useLanguage(); // Required by workspace rules

  // Get account ID from URL params
  const accountId = window.location.pathname.split('/')[4]; // /ja/admin/users/[id]/edit

  // Early return if no account ID
  if (!accountId) {
    console.error('❌ No account ID provided');
    return <ErrorUI message="users.error.noAccountId" />;
  }

  return <EditUserContainer accountId={accountId} />;
}

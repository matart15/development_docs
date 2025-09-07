import { ErrorUI } from '@/components/container_allowed/ErrorUI';
import { useParams } from '@/router';

import { UserDetailContainer } from './_components/container/UserDetailContainer';

export default function UserDetailPage() {
  // Step 1: Check url params and queries in index.tsx, display loading/error, only render container with good data
  const params = useParams('/:lang?/admin/users/:id');
  const accountId = params?.id || '';

  // Early return if no account ID
  if (!accountId) {
    console.error('❌ No account ID provided');
    return <ErrorUI message="users.error.noAccountId" />;
  }

  return <UserDetailContainer accountId={accountId} />;
}

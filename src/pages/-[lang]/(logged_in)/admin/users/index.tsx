import { useAllSearchParams } from '@/hooks/useAllSearchParams';
import { useLanguage } from '@/hooks/useLanguage';

import { UsersContainer } from './_components/container/UsersContainer';

export default function UsersPage() {
  useLanguage(); // Required by workspace rules

  // Step 1: Check url params and queries in index.tsx, display loading/error, only render container with good data
  const { changeSearchParam, params } = useAllSearchParams();

  return <UsersContainer changeSearchParam={changeSearchParam} params={params} />;
}

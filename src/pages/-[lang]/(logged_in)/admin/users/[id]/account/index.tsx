import { useLanguage } from '@/hooks/useLanguage';

import EditAccountContainer from './_components/container/EditAccountContainer';

export default function EditAccount() {
  useLanguage(); // Required by workspace rules

  return <EditAccountContainer />;
}

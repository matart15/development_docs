import { useLanguage } from '@/hooks/useLanguage';

import CreateUserContainer from './_components/container/CreateUserContainer';

export default function CreateUser() {
  useLanguage(); // Required by workspace rules

  return <CreateUserContainer />;
}

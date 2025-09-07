import { useLanguage } from '@/hooks/useLanguage';
import { useNavigate } from '@/router';

import { useCreateUser } from '../hooks/useCreateUser';
import { useCreateUserForm } from '../hooks/useCreateUserForm';
import CreateUserForm from '../ui/CreateUserForm';

export default function CreateUserContainer() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const { createUser, isLoading, error } = useCreateUser();
  const { form, fillTestData } = useCreateUserForm({ onSubmit: async () => {} });

  const handleSubmit = async (formData: any) => {
    try {
      await createUser(formData);
      // Navigate back to users list on success
      navigate('/:lang?/admin/users', { params: { lang: language } });
    } catch (err) {
      // Error is handled by the hook
      console.error('Failed to create user:', err);
    }
  };

  return (
    <div className="container mx-auto py-6 space-y-6">
      <CreateUserForm
        form={form}
        onSubmit={handleSubmit}
        isLoading={isLoading}
        error={error}
        fillTestData={fillTestData}
        t={t}
      />
    </div>
  );
}

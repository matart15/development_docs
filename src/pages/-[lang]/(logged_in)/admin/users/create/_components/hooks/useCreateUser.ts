import { useState } from 'react';

import { useCreateUser as useCreateUserMutation } from '@/hooks/db/users/mutations/useCreateUser';

export function useCreateUser() {
  const [error, setError] = useState<string | null>(null);

  const createUserMutation = useCreateUserMutation();

  // Override the onError to set local error state
  const handleCreateUser = async (data: Parameters<typeof createUserMutation.mutateAsync>[0]) => {
    try {
      setError(null);
      return await createUserMutation.mutateAsync(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      throw err;
    }
  };

  return {
    createUser: handleCreateUser,
    isLoading: createUserMutation.isPending,
    error,
    resetError: () => setError(null),
  };
}

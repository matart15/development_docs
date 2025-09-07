import { useContext } from 'react';

import { AuthContext } from '@/contexts/AuthContext';

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Legacy alias for backward compatibility
export function useUserProfile() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useUserProfile must be used within an AuthProvider');
  }

  return {
    userType: context.userType,
    isLoading: context.isLoading,
  };
}

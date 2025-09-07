import type { User } from '@supabase/supabase-js';

// User types
// app_metadata.user_type is null/undefined, we treat them as a job seeker in behavior.
export type UserType = 'admin' | 'company';

// Basejump account types
export type BasejumpAccount = {
  account_id: string;
  account_role: 'owner' | 'member';
  personal_account: boolean;
  name: string;
};

// Auth context types
export type AuthState = {
  user: User | null;
  // Undefined userType means a logged-in user with no explicit role (job seeker behavior)
  userType: UserType | undefined;
  isLoading: boolean;
};

export type AuthActions = {
  signOut: () => Promise<void>;
  setUser: (user: User | null) => void;
};

export type AuthContextType = {} & AuthState & AuthActions;

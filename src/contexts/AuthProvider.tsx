import type { User } from '@supabase/supabase-js';
import { useEffect, useMemo, useState } from 'react';

import { Loading } from '@/components/loading';
import { supabase } from '@/lib/supabase';
import type { UserType } from '@/types/auth';

import { AuthContext } from './AuthContext';

export function getUserType(user: User): UserType | undefined {
  const metaType = (user.app_metadata as any)?.user_type as
    | string
    | undefined
    | null;
  if (metaType === 'admin' || metaType === 'company') {
    return metaType;
  }
  return undefined;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // const [userType, setUserType] = useState<UserType>('guest');
  const userType = useMemo(() => {
    if (!user) {
      return undefined;
    }
    const type = getUserType(user);
    return type;
  }, [user]);
  const [isLoading, setIsLoading] = useState(true);

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  // Initialize auth state
  useEffect(() => {
    let mounted = true;

    const initializeAuth = async () => {
      try {
        // Get initial session
        const {
          data: { session },
        } = await supabase.auth.getSession();
        const initialUser = session?.user ?? null;

        if (!mounted) {
          return;
        }

        if (initialUser) {
          // If user exists, load their type immediately
          try {
            // Pre-calculate in case future logic needs it
            void getUserType(initialUser);
            if (mounted) {
              setUser(initialUser);
            }
          } catch (error) {
            console.error('Error loading user type:', error);
            if (mounted) {
              setUser(initialUser);
            }
          }
        } else {
          // No user, clear state
          if (mounted) {
            setUser(null);
          }
        }
      } catch (error) {
        console.error('Error getting initial session:', error);
        if (mounted) {
          setUser(null);
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    };

    initializeAuth();

    // Set up auth state change listener
    const {
      data: { subscription: _subscription },
    } = supabase.auth.onAuthStateChange(async ({ event, session }) => {
      if (!mounted) {
        return;
      }

      if (event === 'SIGNED_IN' && session?.user) {
        setUser(session.user);
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
      } else if (event === 'TOKEN_REFRESHED' && session?.user) {
        setUser(session.user);
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  const contextValue = useMemo(
    () => ({
      user,
      userType,
      isLoading,
      signOut,
      setUser,
    }),
    [user, userType, isLoading],
  );

  if (isLoading) {
    return <Loading message="認証状態を確認中..." size="lg" />;
  }

  return <AuthContext value={contextValue}>{children}</AuthContext>;
}

import { useCallback, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import { Loading } from '@/components/loading';
import { Toaster } from '@/components/ui/sonner';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/hooks/useLanguage';
import { checkJobSeekerProfileComplete } from '@/hooks/useProfileValidation';
import { useNavigate } from '@/router';

// Simplified path mapping
const PATH_MAPPING = {
  admin: '/:lang?/admin',
  company: '/:lang?/company',
  undefined: '/:lang?/user', // job seeker
} as const;

/**
 * Layout component for authenticated users
 * Handles authentication, role-based redirects, and profile completion checks
 */
export default function LoggedInLayout() {
  const { t, language } = useLanguage();
  const { user, userType, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isCheckingProfile, setIsCheckingProfile] = useState(false);

  // Check if user has access to current path
  const hasAccessToCurrentPath = useCallback(() => {
    const path = location.pathname;

    // Extract section from path (e.g., /ja/admin -> admin)
    const sectionMatch = path.match(/^\/(ja|en)\/([^/]+)/);
    if (!sectionMatch) {
      return true;
    } // Allow access to root paths

    const section = sectionMatch[2];
    const allowedSection = userType === undefined ? 'user' : userType;

    return section === allowedSection;
  }, [userType, location.pathname]);

  // Handle all navigation logic
  useEffect(() => {
    if (isLoading || isCheckingProfile) {
      return;
    }

    // Redirect to login if not authenticated
    if (!user) {
      navigate('/:lang?/login', { params: { lang: language } });
      return;
    }

    // Check if user has access to current path
    if (!hasAccessToCurrentPath()) {
      const targetPath = PATH_MAPPING[userType || 'undefined'];
      navigate(targetPath as any, { params: { lang: language } });
      return;
    }

    // Handle root path redirects
    const isOnRootPath = location.pathname.match(/^\/(ja|en)?\/?$/);
    if (isOnRootPath) {
      const targetPath = PATH_MAPPING[userType || 'undefined'];
      navigate(targetPath as any, { params: { lang: language } });
      return;
    }

    // Check profile completion for job seekers
    if (userType === undefined) {
      const checkProfile = async () => {
        setIsCheckingProfile(true);
        try {
          // Add timeout to prevent hanging
          const timeoutPromise = new Promise(({ reject }) =>
            setTimeout(() => reject(new Error('Profile check timeout')), 5000),
          );

          const profilePromise = checkJobSeekerProfileComplete();
          const isComplete = (await Promise.race([
            profilePromise,
            timeoutPromise,
          ])) as boolean;

          if (!isComplete) {
            // Only redirect if we're not already on the setup page
            if (!location.pathname.includes('/user/profile/setup')) {
              navigate('/:lang?/user/profile/setup' as any, {
                params: { lang: language },
              });
            }
          }
        } catch (error) {
          console.error('Error checking profile completion:', error);
          // If profile check fails, don't redirect to prevent infinite loops
        } finally {
          setIsCheckingProfile(false);
        }
      };

      void checkProfile();
    }
  }, [
    user,
    userType,
    isLoading,
    location.pathname,
    hasAccessToCurrentPath,
    navigate,
    language,
    isCheckingProfile,
  ]);

  // Show loading states
  if (isLoading || isCheckingProfile) {
    return <Loading message={t('auth.checkingProfile')} />;
  }

  if (!user) {
    return <Loading message={t('auth.redirectingToLogin')} />;
  }

  if (!hasAccessToCurrentPath()) {
    return <Loading message={t('auth.redirecting')} />;
  }

  const isOnRootPath = location.pathname.match(/^\/(ja|en)?\/?$/);
  if (isOnRootPath) {
    return <Loading message={t('auth.redirecting')} />;
  }

  return (
    <>
      <Toaster />
      <Outlet />
    </>
  );
}

export function Catch() {
  const { t } = useLanguage();

  return (
    <div className="fixed inset-0 bg-gray-50 flex items-center justify-center p-4 z-50">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <div className="text-red-500 text-6xl mb-6">⚠️</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          {t('common.somethingWentWrong')}
        </h1>
        <p className="text-gray-600 mb-6">{t('common.tryRefreshing')}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          {t('common.refreshPage')}
        </button>
      </div>
    </div>
  );
}

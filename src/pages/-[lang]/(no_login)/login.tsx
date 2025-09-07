import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/hooks/useLanguage';
import { supabase } from '@/lib/supabase';
import { Link, useNavigate } from '@/router';

export default function LoginPage() {
  const { t, language, setLanguage } = useLanguage();
  const { setUser } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepLoggedIn, setKeepLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const { data: { user }, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError(error.message);
        return;
      }
      if (!user) {
        return;
      }

      setUser(user);
      navigate('/:lang?', { params: { lang: language } });
    } catch {
      setError(t('auth.loginFailed'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Background text */}
      <div className="absolute left-8 top-32 text-indigo-900/5 text-6xl font-normal font-['Nuosu_SIL'] select-none pointer-events-none z-0 whitespace-nowrap">
        しごとヴィレッジ
      </div>
      <div className="absolute right-8 bottom-32 text-indigo-900/5 text-9xl font-normal font-['Nuosu_SIL'] select-none pointer-events-none z-0 whitespace-nowrap">
        しごとヴィレッジ
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col justify-center items-center pt-28 gap-5">
        <div className="w-[600px] px-6 py-8 bg-white rounded-[10px] shadow-[0px_1px_2px_-1px_rgba(121,87,194,0.10)] shadow-[0px_1px_3px_0px_rgba(121,87,194,0.10)] outline outline-1 outline-offset-[-1px] outline-gray-200 flex flex-col gap-4">
          {/* Title and Language Switch */}
          <div className="flex items-center justify-between">
            <h1 className="text-blue-700 text-xl font-bold font-['Noto_Sans_JP'] leading-loose tracking-wide">
              {t('auth.login')}
            </h1>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLanguage('ja')}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  language === 'ja'
                    ? 'bg-blue-700 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                日本語
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  language === 'en'
                    ? 'bg-blue-700 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                English
              </button>
            </div>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            {/* Email field */}
            <div className="flex flex-col gap-2">
              <label className="text-base-foreground text-sm font-medium font-['Geist'] leading-none">
                {t('auth.email')}
              </label>
              <Input
                type="email"
                placeholder={t('auth.emailPlaceholder')}
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="h-9 px-3 py-2 bg-gray-50 rounded-lg shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline outline-1 outline-offset-[-1px] outline-gray-200 text-sm font-normal font-['Noto_Sans_JP'] leading-normal tracking-wide"
                required
              />
            </div>

            {/* Password field */}
            <div className="flex flex-col gap-2">
              <label className="text-base-foreground text-sm font-medium font-['Geist'] leading-none">
                {t('auth.password')}
              </label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder={t('auth.passwordPlaceholder')}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="h-9 px-3 py-2 pr-10 bg-gray-50 rounded-lg shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline outline-1 outline-offset-[-1px] outline-gray-200 text-sm font-normal font-['Noto_Sans_JP'] leading-normal tracking-wide"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-700"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div className="text-red-600 text-sm">{error}</div>
            )}

            {/* Keep logged in checkbox and Submit button */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="keep-logged-in"
                  checked={keepLoggedIn}
                  onCheckedChange={checked => setKeepLoggedIn(checked as boolean)}
                  className="h-4 w-4"
                />
                <label
                  htmlFor="keep-logged-in"
                  className="text-base-foreground text-base font-normal font-['Noto_Sans_JP'] leading-7 tracking-wide"
                >
                  {t('auth.keepLoggedIn')}
                </label>
              </div>
              <Button
                type="submit"
                disabled={isLoading}
                className="h-9 px-5 py-2 bg-blue-700 rounded-[10px] text-gray-50 text-sm font-bold font-['Noto_Sans_JP'] leading-normal tracking-wide hover:bg-blue-800"
              >
                {isLoading ? t('auth.loggingIn') : t('auth.loginButton')}
              </Button>
            </div>
          </form>

          {/* Social Login Buttons */}
          <div className="flex flex-col gap-3">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-gray-500 font-medium">
                  {t('auth.orContinueWith')}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 items-center">
              {/* Line Login Button */}
              <Button
                type="button"
                variant="outline"
                className="h-10 w-1/2 px-4 bg-[#00B900] hover:bg-[#009900] text-white border-[#00B900] hover:border-[#009900] font-medium font-['Noto_Sans_JP'] "
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
                </svg>
                {t('auth.loginWithLine')}
              </Button>

              {/* Facebook Login Button */}
              <Button
                type="button"
                variant="outline"
                className="h-10 w-1/2 px-4 bg-[#1877F2] hover:bg-[#166FE5] text-white border-[#1877F2] hover:border-[#166FE5] font-medium font-['Noto_Sans_JP'] "
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                {t('auth.loginWithFacebook')}
              </Button>
            </div>
          </div>

          {/* Register link */}
          <div className="text-center mt-4">
            <p className="text-gray-600">
              {t('auth.noAccount')}
              {' '}
              <Link
                to="/:lang?/register"
                params={{ lang: language }}
                className="text-blue-600 hover:underline"
              >
                {t('auth.register')}
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="px-96 pt-8 bg-white border-t border-gray-200 flex flex-col justify-center items-center">
        <div className="w-[1152px] max-w-[1152px] min-w-64 flex flex-col gap-7">
          <div className="flex justify-between items-start">
            <div className="flex flex-col items-center">
              <div className="text-center text-black text-sm font-normal font-['DM_Sans']">
                Company
              </div>
            </div>
            <div className="w-px border-r border-gray-300" />
            <div className="flex flex-col items-center">
              <div className="text-center text-black text-sm font-normal font-['DM_Sans']">
                Term Privacy
              </div>
            </div>
            <div className="w-px border-r border-gray-300" />
            <div className="flex flex-col items-center">
              <div className="text-center text-black text-sm font-normal font-['DM_Sans']">
                Recruiter
              </div>
            </div>
            <div className="w-px border-r border-gray-300" />
            <div className="flex flex-col items-center">
              <div className="text-center text-black text-sm font-normal font-['DM_Sans']">
                外国人の定着支援サービスに関心がある方はこちら
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="text-center text-gray-500 text-xs font-normal font-['DM_Sans']">
              ©2025 Guidable, Inc.
            </div>
            <div className="flex gap-2 text-xs">
              <button
                type="button"
                onClick={() => setLanguage('ja')}
                className="text-blue-600 hover:underline"
              >
                日本語
              </button>
              <span className="text-gray-400">|</span>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className="text-blue-600 hover:underline"
              >
                English
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

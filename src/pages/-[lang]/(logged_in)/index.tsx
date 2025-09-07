import { useLanguage } from '@/hooks/useLanguage'; // eslint-disable-line boundaries/element-types

export default function LanguageIndex() {
  const { t } = useLanguage();

  // This page should rarely be reached since redirects are handled in the layout
  // But if it is reached, show a loading state
  return <div>{t('common.redirecting')}</div>;
}

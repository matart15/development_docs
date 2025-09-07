import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { useNavigate } from "@/router";

export type Language = "ja" | "en";

export function useLanguage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  // Get language from URL as the source of truth
  const getLanguageFromURL = (): Language => {
    const pathLang = location.pathname.match(/^\/(ja|en)/)?.[1];
    if (pathLang && (pathLang === "ja" || pathLang === "en")) {
      return pathLang as Language;
    }
    // Fallback to default
    return "ja";
  };

  const language = getLanguageFromURL();

  const setLanguage = (lang: Language) => {
    // Update i18n language
    i18n.changeLanguage(lang);

    // Update URL immediately
    const currentPath = location.pathname;
    const pathWithoutLang = currentPath.replace(/^\/(ja|en)/, "") || "/";
    const newPath = `/${lang}${pathWithoutLang}`;

    if (currentPath !== newPath) {
      navigate(newPath as any, { replace: true });
    }
  };

  // Custom t function that maintains the same interface
  const tWithParams = (
    key: string,
    params?: Record<string, string | number>
  ): string => {
    return t(key, params);
  };

  return {
    language,
    setLanguage,
    t: tWithParams,
  };
}

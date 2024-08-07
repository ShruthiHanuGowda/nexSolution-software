import { languageAtom } from '@flyksoft/design/components/layout/TopHeader/partials';
import { useSetAtom } from 'jotai';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';

type AvailableLanguagesType = 'fa' | 'en';
const AVAILABLE_LANGUAGES: string[] = ['fa', 'en'];

export const useUpdateRouteLang = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const setLang = useSetAtom(languageAtom);
  const { i18n } = useTranslation();

  const changeLanguage = (lang: AvailableLanguagesType) => {
    setLang(lang);
    i18n.changeLanguage(lang);
    navigate(`/${lang}/${pathname.split('/').slice(2).join('/')}`);
  };

  useEffect(() => {
    const routeLang = pathname.split('/')[1];
    if (AVAILABLE_LANGUAGES.includes(routeLang)) i18n.changeLanguage(routeLang);
    else changeLanguage(i18n.language as AvailableLanguagesType);
  }, [i18n, pathname]);

  return { changeLanguage };
};

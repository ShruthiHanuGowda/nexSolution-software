import { initReactI18next } from 'react-i18next';
import i18next from 'i18next';
import languageDetector from 'i18next-browser-languagedetector';
import backend from 'i18next-http-backend';

i18next
  .use(backend)
  .use(languageDetector)
  .use(initReactI18next)
  .init({
    keySeparator: false,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18next;

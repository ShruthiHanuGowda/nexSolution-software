import ReactDOM from 'react-dom/client';
import { I18nextProvider, initReactI18next } from 'react-i18next';
import i18next from 'i18next';
import languageDetector from 'i18next-browser-languagedetector';
import backend from 'i18next-http-backend';

import { App } from '@flyksoft/app';

import global_ar from '../public/locales/ar/translation.json';
import global_en from '../public/locales/en/translation.json';
import global_fa from '../public/locales/fa/translation.json';

i18next
  .use(backend)
  .use(languageDetector)
  .use(initReactI18next)
  .init({
    lng: localStorage.getItem('lang') || 'en', // Use stored language or 'en' as default
    keySeparator: false,
    fallbackLng: 'en',
    resources: {
      en: {
        translation: global_en,
      },
      fa: {
        translation: global_fa,
      },
      ar: {
        translation: global_ar,
      },
    },

    interpolation: {
      escapeValue: false,
    },
  });
ReactDOM.createRoot(document.getElementById('root')!).render(
  <I18nextProvider i18n={i18next}>
    <App />
  </I18nextProvider>
);

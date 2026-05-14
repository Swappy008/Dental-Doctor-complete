'use client';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '../locales/en.json';
import mr from '../locales/mr.json';

// Initialize i18next only once
if (!i18n.isInitialized) {
  i18n
    .use(initReactI18next)
    .init({
      resources: {
        en: { translation: en },
        mr: { translation: mr },
      },
      lng: 'en',           // Default language
      fallbackLng: 'en',   // Fallback if key missing in current language
      interpolation: {
        escapeValue: false, // React already handles escaping
      },
    });
}

export default i18n;

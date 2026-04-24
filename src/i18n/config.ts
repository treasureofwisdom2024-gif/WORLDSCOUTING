import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
 
export const languages = [
    { code: 'ar', name: 'العربية', nativeName: 'العربية', voice: 'ar-SA' },
    { code: 'en', name: 'English', nativeName: 'English', voice: 'en-US' }
];


import ar from './locales/ar.json';
import en from './locales/en.json';
import es from './locales/es.json';

const resources = {
    ar: { translation: ar },
    en: { translation: en },
    es: { translation: es },
};

// استخدام i18next مباشرة بدلاً من i18n لتجنب مشاكل التصدير في Vite
i18next
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        lng: localStorage.getItem('i18nextLng') || 'ar', // جعل العربية هي اللغة الافتراضية
        fallbackLng: 'en',
        supportedLngs: ['ar', 'en', 'es'],
        interpolation: {
            escapeValue: false, // لا نحتاجه مع React لأنه يحمينا تلقائياً
        },
        detection: {
            order: ['localStorage', 'navigator'],
            caches: ['localStorage'],
        },
    });

// إضافة وظيفة لتغيير اتجاه الصفحة تلقائياً عند تغيير اللغة
i18next.on('languageChanged', (lng) => {
    document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lng;
});

export default i18next;
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import ar from "./locales/ar.json";
import en from "./locales/en.json";
import fr from "./locales/fr.json";
import es from "./locales/es.json";
import de from "./locales/de.json";
import tr from "./locales/tr.json";

export const languages = [
  { code: "ar", label: "العربية", dir: "rtl", voice: "ar-SA" },
  { code: "en", label: "English", dir: "ltr", voice: "en-US" },
] as const;

export type LangCode = (typeof languages)[number]["code"];

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: { 
      ar: { translation: ar },
      en: { translation: en },
      fr: { translation: fr },
      es: { translation: es },
      de: { translation: de },
      tr: { translation: tr }
    },
    lng: "ar", // Default starting language
    fallbackLng: "ar",
    interpolation: { escapeValue: false },
    detection: { order: ["localStorage", "cookie", "navigator"], caches: ["localStorage", "cookie"] },
  });

export default i18n;

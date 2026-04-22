import { useTranslation } from "react-i18next";
import { languages } from "../i18n/config";
import { Globe } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface Props {
  scrolled?: boolean;
}

const LanguageSwitcher = ({ scrolled = false }: Props) => {
  const { i18n, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // 1. تحديث اتجاه الصفحة (RTL/LTR) فور تغيير اللغة
  useEffect(() => {
    const dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  // 2. إغلاق القائمة عند الضغط خارجها
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const current = languages.find((l) => l.code === i18n.language);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative font-body">
      <button
        onClick={() => setOpen(!open)}
        className={`hidden md:flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-md transition-colors ${scrolled ? "text-foreground/60 hover:text-primary" : "text-primary-foreground/60 hover:text-secondary"
          }`}
        aria-label={t("common.switchLanguage") || "Switch Language"}
      >
        <Globe size={16} />
        <span className="text-xs font-bold">{current?.code.toUpperCase()}</span>
      </button>

      {open && (
        <div className="absolute top-full mt-2 end-0 bg-white border border-gray-200 rounded-xl shadow-xl py-2 min-w-[140px] z-50 animate-in fade-in slide-in-from-top-2">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => changeLanguage(lang.code)}
              className={`w-full text-start px-4 py-2 text-sm transition-colors ${i18n.language === lang.code
                  ? "bg-blue-50 text-blue-600 font-bold"
                  : "text-gray-700 hover:bg-gray-100"
                }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span>{lang.nativeName}</span>
                <span className="text-[10px] text-gray-400 uppercase opacity-70">{lang.code}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
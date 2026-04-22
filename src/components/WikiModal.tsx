import React from "react";
import { X, ExternalLink, ShieldCheck } from "lucide-react";
import { wikiData } from '../data/wikiData';
import { useTranslation } from "react-i18next";

interface WikiModalProps {
  id: string | null;
  onClose: () => void;
}

const WikiModal: React.FC<WikiModalProps> = ({ id, onClose }) => {
  const { i18n, t } = useTranslation();
  if (!id || !wikiData[id]) return null;

  const entry = wikiData[id];
  const lang = i18n.language === "ar" ? "ar" : "en";
  const content = entry[lang];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300 shadow-2xl">
      <div 
        className="relative w-full max-w-2xl bg-white rounded-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-5 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-primary-light px-8 py-6 text-white relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/70">
              {t("common.internalWiki")}
            </span>
            <h2 className="text-3xl font-heading font-extrabold tracking-tight">
              {content.title}
            </h2>
            <p className="text-secondary font-medium font-body italic">
              {content.subtitle}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="px-8 py-8 max-h-[60vh] overflow-y-auto">
          <div className="space-y-4 text-gray-700 leading-relaxed font-body">
            {content.content.map((paragraph, idx) => (
              <p 
                key={idx} 
                className={paragraph.startsWith("-") || paragraph.match(/^\d\./) ? "pl-4 border-l-2 border-primary/20" : ""}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-8 py-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-gray-400 font-bold uppercase tracking-tighter">
          <div className="flex items-center gap-2">
            <ShieldCheck size={14} className="text-secondary" />
            <span>{content.footer}</span>
          </div>
          <div className="flex items-center gap-2 text-primary/60">
            <span>{t("common.officialResource")}</span>
            <ExternalLink size={12} />
          </div>
        </div>
      </div>
      
      {/* Background click to close */}
      <div className="absolute inset-0 -z-10" onClick={onClose} />
    </div>
  );
};

export default WikiModal;

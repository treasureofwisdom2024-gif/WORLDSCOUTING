import React from "react";
import { BookOpen, ArrowLeft, ShieldCheck, ShoppingCart, ExternalLink } from "lucide-react";
import { wikiData } from '../data/wikiData';
import { useTranslation } from "react-i18next";
import shopData from '../data/shopData.json';
import { Link } from "react-router-dom";

interface InternalGuideViewerProps {
  wikiId: string;
  onBack: () => void;
}

const InternalGuideViewer: React.FC<InternalGuideViewerProps> = ({ wikiId, onBack }) => {
  const { i18n, t } = useTranslation();
  const entry = wikiData[wikiId];

  if (!entry) return null;

  const lang = (i18n.language as "ar" | "en" | "fr" | "es") || "en";
  const content = entry[lang] || entry.en;

  // Fetch related products data
  const relatedProducts = entry.relatedProducts?.map(id => 
    shopData.find(p => p.id === id)
  ).filter(Boolean);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 animate-in fade-in slide-in-from-bottom-5 duration-500">
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-primary hover:text-primary/70 font-bold mb-8 transition-colors group"
      >
        <ArrowLeft size={18} className="rtl:rotate-180 group-hover:-translate-x-1 rtl:group-hover:translate-x-1 transition-transform" />
        {t("library.back")}
      </button>

      {/* Guide Header */}
      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100 mb-8 overflow-hidden relative">
        <div className="absolute top-0 right-0 rtl:right-auto rtl:left-0 w-32 h-32 bg-primary/5 rounded-bl-full rtl:rounded-bl-none rtl:rounded-br-full -mr-10 -mt-10 rtl:mr-0 rtl:-ml-10" />
        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
          <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center text-white shrink-0">
            <BookOpen size={32} />
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-primary leading-tight">
              {content.title}
            </h1>
            <p className="text-xl text-secondary font-medium italic">
              {t("common.officialResource")}
            </p>
          </div>
        </div>
      </div>

      {/* Guide Content */}
      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-gray-50 space-y-8 mb-12">
        <div className="prose prose-purple max-w-none">
          <h2 className="text-2xl font-bold text-gray-800 border-b pb-2 mb-6 uppercase tracking-wide font-heading">
            {lang === "ar" ? "نظرة عامة مفصلة" : 
             lang === "fr" ? "Aperçu Détaillé" : 
             lang === "es" ? "Resumen Detallado" : "Detailed Overview"}
          </h2>
          <div className="space-y-6">
            {content.content.map((text, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="mt-1.5 w-1.5 h-1.5 bg-secondary rounded-full shrink-0" />
                <p className="text-lg text-gray-600 leading-relaxed font-body">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Action / Disclaimer */}
        <div className="mt-12 p-6 bg-secondary/5 rounded-2xl border border-secondary/10 flex items-start gap-4">
          <ShieldCheck className="text-secondary shrink-0" size={24} />
          <div className="space-y-1">
            <p className="text-sm font-bold text-secondary uppercase tracking-widest">
              {lang === "ar" ? "معرفة موثقة" : 
               lang === "fr" ? "CONNAISSANCE VÉRIFIÉE" : 
               lang === "es" ? "CONOCIMIENTO VERIFICADO" : "VERIFIED KNOWLEDGE"}
            </p>
            <p className="text-xs text-gray-500 italic">
              {lang === "ar" ? "هذا الدليل هو نسخة مختصرة من المهارات الكشفية الرسمية. ارجع دائماً لقائد طليعتك للتطبيق العملي." :
               lang === "fr" ? "Ce guide est une version abrégée des manuels scouts officiels. Référez-vous toujours à votre chef de patrouille." :
               lang === "es" ? "Esta guía es una versión resumida de los manuales scout oficiales. Consulte siempre con su guía de patrulla." :
               "This guide serves as a condensed version of official scouting manuals. Always refer to your patrol leader for practical demonstrations."}
            </p>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts && relatedProducts.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center gap-3 border-b pb-4">
            <ShoppingCart className="text-primary" size={24} />
            <h2 className="text-2xl font-black text-primary font-heading uppercase tracking-tight">
              {t("store.relatedGear")}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedProducts.map((p: any) => (
              <Link 
                key={p.id}
                to="/store" 
                className="group flex flex-col sm:flex-row bg-white rounded-2xl border border-border shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 overflow-hidden"
              >
                <div className="w-full sm:w-24 h-24 shrink-0 bg-muted overflow-hidden">
                  <img src={p.image} alt={p.name[lang]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-4 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="font-bold text-foreground text-sm leading-tight group-hover:text-primary transition-colors">
                      {p.name[lang] || p.name.en}
                    </h3>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs font-black text-primary uppercase">
                      {p.price[lang === 'ar' ? 'EGP' : 'USD']} {t(`store.${lang === 'ar' ? 'egp' : 'usd'}`)}
                    </span>
                    <span className="flex items-center gap-1 text-[10px] font-bold text-secondary uppercase tracking-widest">
                      {t("store.viewInStore")} <ExternalLink size={10} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Official Branding Footer */}
      <div className="mt-16 text-center">
        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest px-4 py-2 bg-gray-50 rounded-full inline-block">
          {content.footer}
        </p>
      </div>
    </div>
  );
};

export default InternalGuideViewer;

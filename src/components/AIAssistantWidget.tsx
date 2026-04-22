import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Bot, X, Send, Settings, Languages, 
  DollarSign, Eye, EyeOff, Layout,
  Video, Mic, HandMetal, PersonStanding
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { useAccessibility, AccessMode } from '../contexts/AccessibilityContext';
import { useCurrency, CurrencyCode } from '../contexts/CurrencyContext';
import settings from '../data/settings.json';

const AIAssistantWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"chat" | "settings">("chat");
  const { i18n, t } = useTranslation();
  const isRTL = i18n.language === "ar";
  const { mode, setMode } = useAccessibility();
  const { geoData, toggleCurrency } = useCurrency();

  const accessModes: { id: AccessMode; icon: any; label: string; enLabel: string }[] = [
    { id: "standard", icon: PersonStanding, label: "الوضع القياسي", enLabel: "Standard Mode" },
    { id: "sign", icon: HandMetal, label: "لغة الإشارة", enLabel: "Sign Language" },
    { id: "audio", icon: Mic, label: "الوصف الصوتي", enLabel: "Audio Description" },
    { id: "motor", icon: Layout, label: "تبسيط حركي", enLabel: "Simplified Motion" },
  ];

  const handleLanguageToggle = () => {
    const nextLang = i18n.language === "ar" ? "en" : "ar";
    i18n.changeLanguage(nextLang);
  };

  return (
    <div className="fixed bottom-10 left-6 md:left-10 z-[100] flex flex-col items-start font-cairo" dir={isRTL ? "rtl" : "ltr"}>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 20, transformOrigin: isRTL ? "bottom right" : "bottom left" }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="bg-white/90 backdrop-blur-3xl rounded-[3rem] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.4)] mb-6 w-[380px] border border-white overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-2xl flex items-center justify-center">
                  {activeTab === "chat" ? <Bot size={24} className="text-primary" /> : <Settings size={22} className="text-primary" />}
                </div>
                <div>
                  <h3 className="font-black text-sm uppercase tracking-wider">
                    {activeTab === "chat" ? (isRTL ? "المساعد الذكي" : "Scout Assistant") : (isRTL ? "إعدادات الوصول" : "Access Hub")}
                  </h3>
                  <p className="text-[10px] text-slate-400 font-bold">ALFOHOD CITY PRO v1.2</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex bg-slate-100 p-1.5 gap-1">
              <button 
                onClick={() => setActiveTab("chat")}
                className={`flex-1 py-3 rounded-[1.5rem] text-xs font-black uppercase tracking-tight transition-all ${activeTab === "chat" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"}`}
              >
                {isRTL ? "المحادثة" : "Chat"}
              </button>
              <button 
                onClick={() => setActiveTab("settings")}
                className={`flex-1 py-3 rounded-[1.5rem] text-xs font-black uppercase tracking-tight transition-all ${activeTab === "settings" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"}`}
              >
                {isRTL ? "الوصول" : "Accessibility"}
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 min-h-[400px] max-h-[500px] overflow-y-auto p-6 custom-scrollbar">
              {activeTab === "chat" ? (
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Bot size={20} className="text-primary" />
                    </div>
                    <div className="bg-slate-100 p-4 rounded-[1.5rem] rounded-tr-none text-sm font-bold text-slate-700 leading-relaxed">
                      {isRTL ? "أهلاً بك في مدينة الفهود الرقمية! كيف يمكنني توجيهك اليوم؟" : "Welcome to the digital Leopards City! How can I guide you today?"}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-8">
                  {/* Access Modes */}
                  <div className="grid grid-cols-2 gap-3">
                    {accessModes.map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setMode(m.id)}
                        className={`flex flex-col items-center justify-center p-4 rounded-[1.8rem] border-2 transition-all ${
                          mode === m.id 
                            ? "bg-slate-900 border-slate-900 text-white shadow-xl scale-[1.05]" 
                            : "bg-slate-50 border-transparent text-slate-500 hover:border-slate-200"
                        }`}
                      >
                        <m.icon size={24} className="mb-2" />
                        <span className="text-[10px] font-black uppercase text-center leading-tight">
                          {isRTL ? m.label : m.enLabel}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* System Toggles */}
                  <div className="space-y-3 pt-4 border-t border-slate-100">
                    <button 
                      onClick={handleLanguageToggle}
                      className="w-full flex items-center justify-between p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <Languages className="text-primary" size={20} />
                        <span className="text-sm font-black text-slate-700">{isRTL ? "لغة المنصة" : "App Language"}</span>
                      </div>
                      <span className="bg-white px-3 py-1 rounded-lg text-xs font-black group-hover:bg-primary group-hover:text-white transition-colors">{i18n.language.toUpperCase()}</span>
                    </button>

                    <div className="w-full flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                      <div className="flex items-center gap-3">
                        <DollarSign className="text-primary" size={20} />
                        <span className="text-sm font-black text-slate-700">{isRTL ? "العملة" : "Currency"}</span>
                      </div>
                      <div className="flex gap-1 bg-white p-1 rounded-xl">
                        {(['EGP', 'USD'] as CurrencyCode[]).map(c => (
                          <button 
                            key={c}
                            onClick={() => toggleCurrency(c)}
                            disabled={geoData.isInternational && c === 'EGP'}
                            className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all ${
                              geoData.currency === c ? "bg-slate-900 text-white shadow-md" : "text-slate-400 hover:text-slate-600 disabled:opacity-30"
                            }`}
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Input for Chat */}
            {activeTab === "chat" && (
              <div className="p-6 bg-slate-50 border-t border-slate-100">
                <div className="relative group">
                  <input 
                    type="text" 
                    placeholder={isRTL ? "اسألني أي شيء..." : "Ask me anything..."} 
                    className="w-full h-14 text-sm px-6 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all font-bold pr-14"
                  />
                  <button className={`absolute ${isRTL ? 'left-4' : 'right-4'} top-1/2 -translate-y-1/2 text-primary hover:scale-125 transition-transform`}>
                    <Send size={20} className={isRTL ? "rotate-180" : ""} />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button 
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-16 h-16 bg-slate-900 text-white rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex items-center justify-center border-4 border-white relative group"
      >
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-[20px] opacity-0 group-hover:opacity-100 transition-opacity" />
        {isOpen ? <X size={28} /> : <Bot size={32} className="relative z-10" />}
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full border-2 border-white flex items-center justify-center"
        >
          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
        </motion.div>
      </motion.button>
    </div>
  );
};

export default AIAssistantWidget;

import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Map, ArrowRight } from "lucide-react";
import { useSignLanguage } from '../hooks/useSignLanguage';
import { useTranslation } from "react-i18next";

const NotFound = () => {
  const location = useLocation();
  const { getSignProps } = useSignLanguage();
  const { i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-900 flex items-center justify-center p-6 font-cairo">
      {/* Background Elements */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] opacity-50" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative z-10 w-full max-w-lg text-center bg-white/5 backdrop-blur-2xl border border-white/10 p-12 rounded-[3.5rem] shadow-2xl"
      >
        <div className="w-24 h-24 bg-primary/20 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 border border-primary/30 shadow-xl shadow-primary/10">
           <Map size={48} className="text-primary animate-pulse" />
        </div>
        
        <h1 className="text-8xl font-black text-white mb-4 tracking-tighter opacity-20">404</h1>
        
        <h2 className="text-4xl font-black text-white mb-6 uppercase tracking-tight" {...getSignProps("scouting")}>
           {isRTL ? "لقد تهت في الغابة!" : "Lost in the Woods!"}
        </h2>
        
        <p className="text-slate-400 text-lg font-bold mb-10 leading-relaxed" {...getSignProps("scouting")}>
           {isRTL 
             ? "الصفحة التي تبحث عنها غير موجودة. يبدو أنك سلكت مساراً كشفياً خاطئاً." 
             : "The page you're looking for doesn't exist. It seems you've taken a wrong scouting path."}
        </p>
        
        <Link 
          to="/" 
          className="inline-flex items-center gap-3 bg-primary text-white px-10 py-5 rounded-[2rem] font-black text-xl hover:scale-105 hover:bg-primary/90 transition-all shadow-xl shadow-primary/30 group"
          {...getSignProps("scouting")}
        >
          {isRTL ? "العودة للمدينة" : "Back to City"}
          <ArrowRight className={`w-6 h-6 transition-transform ${isRTL ? 'rotate-180 group-hover:-translate-x-2' : 'group-hover:translate-x-2'}`} />
        </Link>
      </motion.div>
      
      {/* Decorative Compass Lines */}
      <div className="absolute bottom-20 left-20 w-40 h-40 border border-white/5 rounded-full pointer-events-none" />
      <div className="absolute top-20 right-20 w-60 h-60 border border-white/5 rounded-full pointer-events-none" />
    </div>
  );
};

export default NotFound;

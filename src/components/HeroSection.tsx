import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import logoImage from "@/assets/مدينة الفهود الكشفية الأرشادية لذوي الهمم والأسوياء_1.png";
import { Sparkles, X } from "lucide-react";
import { useSignLanguage } from '../hooks/useSignLanguage';
import { Link } from "react-router-dom";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  badge?: string;
  images?: string[];
  fullWidth?: boolean;
  videoUrl?: string;
  fallbackImage?: string;
}

const HeroSection = ({ title, subtitle, badge, images: customImages, fullWidth = false, videoUrl, fallbackImage }: HeroSectionProps) => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isSignVisible, setIsSignVisible] = useState(true);
  const [zoom, setZoom] = useState(false);
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";
  const { getSignProps } = useSignLanguage();

  const defaultImages = [
    "https://images.unsplash.com/photo-1506869640319-ce1c2472f773?auto=format&fit=crop&q=80&w=1600",
    "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&q=80&w=1600",
    "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=1600",
    "https://images.unsplash.com/photo-1536622417255-b040e6988880?auto=format&fit=crop&q=80&w=1600",
    "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=1600",
    "https://images.unsplash.com/photo-1544413647-ad54092b76fb?auto=format&fit=crop&q=80&w=1600",
    "https://images.unsplash.com/photo-1522066665033-3f7122489155?auto=format&fit=crop&q=80&w=1600",
    "https://images.unsplash.com/photo-1464207687429-7505649dae38?auto=format&fit=crop&q=80&w=1600",
    "https://images.unsplash.com/photo-1588075592446-265fd1e6e76f?auto=format&fit=crop&q=80&w=1600",
    "https://images.unsplash.com/photo-1533240332313-0bc499fbfdb1?auto=format&fit=crop&q=80&w=1600"
  ];

  const images = customImages || defaultImages;

  useEffect(() => {
    setZoom(true);
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
      setZoom(false);
      setTimeout(() => setZoom(true), 50);
    }, 10000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section className={`relative h-[550px] md:h-[750px] overflow-hidden shadow-2xl border border-white/10 transition-all duration-1000 ${fullWidth ? "w-full rounded-none md:rounded-b-[4rem]" : "mx-6 mt-6 rounded-[4rem]"}`}>
      <AnimatePresence mode="wait">
        <motion.div
           key={currentImage}
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           transition={{ duration: 1.5, ease: "easeInOut" }}
           className="absolute inset-0"
        >
          {videoUrl ? (
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover"
              poster={fallbackImage}
            >
              <source src={videoUrl} type="video/mp4" />
            </video>
          ) : (
            <motion.img 
              initial={{ scale: 1.1 }}
              animate={{ scale: zoom ? 1.25 : 1.1 }}
              transition={{ duration: 6, ease: "linear" }}
              src={images[currentImage]} 
              className="w-full h-full object-cover" 
              alt={`Hero Slide ${currentImage + 1}`}
            />
          )}
          {videoUrl ? (
            <div className="absolute inset-0 bg-gradient-to-t from-[#622599]/90 via-[#622599]/60 to-[#622599]/30" />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Floating Smart Assistant */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 z-30">
        <AnimatePresence>
          {isSignVisible && (
            <motion.div 
               initial={{ opacity: 0, y: -20, scale: 0.9 }}
               animate={{ opacity: 1, y: 0, scale: 1 }}
               exit={{ opacity: 0, y: -20, scale: 0.9 }}
               className="bg-white/10 backdrop-blur-3xl px-10 py-4 rounded-[3rem] border border-white/20 text-white font-black text-sm shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex items-center gap-6"
            >
              <img src={logoImage} className="w-14 h-14 object-contain animate-sign-wave" alt="" />
              <span {...getSignProps("scouting")}>{t("hero.welcome")}</span>
              <button 
                onClick={() => setIsSignVisible(false)} 
                className="hover:bg-white/20 p-2 rounded-full transition-colors"
                {...getSignProps("scouting")}
              >
                <X size={16} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Hero Content Overlay */}
      <div className="relative z-10 flex flex-col justify-end h-full p-10 md:p-24 text-white max-w-5xl">
        <div className="space-y-8">
          {badge && (
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-primary/20 backdrop-blur-xl text-primary text-sm font-black uppercase tracking-[0.2em] border border-primary/30 shadow-2xl"
              {...getSignProps("scouting")}
            >
              <Sparkles size={20} className="animate-pulse" />
              {badge}
            </motion.div>
          )}
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className={`text-5xl md:text-8xl font-black tracking-tighter leading-[0.85] drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)] ${isRTL ? "font-cairo" : "font-inter"}`} 
            {...getSignProps("scouting")}
          >
            {(title || "").split(' ').map((word, i) => {
               const isHighlight = word === "الكشافة" || word === "Scouting" || word === "الكشفية";
               return (
                 <span key={i} className={isHighlight ? "text-primary italic" : ""}>{word} </span>
               );
            })}
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="text-xl md:text-3xl font-bold text-slate-200 leading-relaxed max-w-3xl drop-shadow-xl"
            {...getSignProps("scouting")}
          >
            {subtitle}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-wrap gap-6 pt-6"
          >
             <Link to="/academy" className="bg-primary text-slate-950 px-14 py-6 rounded-[2rem] font-black text-2xl shadow-2xl shadow-primary/40 hover:scale-110 active:scale-95 transition-all flex items-center justify-center" {...getSignProps("scouting")}>
                {t("hero.cta_primary")}
             </Link>
             <Link to="/store" className="bg-white/10 backdrop-blur-2xl text-white border border-white/30 px-14 py-6 rounded-[2rem] font-black text-2xl hover:bg-white/20 hover:border-white shadow-2xl transition-all flex items-center justify-center" {...getSignProps("scouting")}>
                {t("hero.cta_secondary")}
             </Link>
          </motion.div>
        </div>
      </div>

      {/* Slide Indicators - Only show if not using video */}
      {!videoUrl && (
        <div className={`absolute bottom-12 ${isRTL ? "left-16" : "right-16"} flex gap-4 z-20`}>
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentImage(i)}
              className={`h-2 transition-all duration-1000 rounded-full ${
                i === currentImage ? "w-20 bg-primary shadow-[0_0_30px_rgba(214,175,55,0.8)]" : "w-4 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default HeroSection;

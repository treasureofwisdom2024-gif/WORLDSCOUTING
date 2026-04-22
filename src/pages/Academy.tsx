import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import academyData from '../data/academy.json';
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useSignLanguage } from '../hooks/useSignLanguage';
import { 
  GraduationCap, 
  Search, 
  BookOpen, 
  ChevronRight,
  LibraryBig,
  History,
  MonitorPlay,
  Activity,
  Clapperboard,
  Languages,
  BookMarked
} from "lucide-react";
import { Input } from '../components/ui/input';
import AcademyCertificatePreview from '../components/AcademyCertificatePreview';
import ReturnToCityButton from '../components/ReturnToCityButton';
import HeroSection from '../components/HeroSection';

interface AcademyResource {
  id: string;
  title: Record<string, string>;
  description: Record<string, string>;
  stage: string;
  subject: string;
  thumbnail: string;
  link: string;
}

const Academy = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const isRTL = lang === "ar";
  const { getSignProps } = useSignLanguage();
  
  const [activeStage, setActiveStage] = useState("all");
  const [activeSubject, setActiveSubject] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const stages = [
    { id: "all", label: "academy.stages.all" },
    { id: "kg", label: "academy.stages.kg" },
    { id: "primary", label: "academy.stages.primary" },
    { id: "preparatory", label: "academy.stages.preparatory" },
    { id: "secondary", label: "academy.stages.secondary" }
  ];

  const subjects = [
    { id: "all", label: "academy.subjects.all", icon: LibraryBig },
    { id: "quran", label: "academy.subjects.quran", icon: BookMarked },
    { id: "scouting", label: "academy.subjects.scouting", icon: BookOpen },
    { id: "technology", label: "academy.subjects.technology", icon: MonitorPlay },
    { id: "history", label: "academy.subjects.history", icon: History },
    { id: "sports", label: "academy.subjects.sports", icon: Activity },
    { id: "animation", label: "academy.subjects.animation", icon: Clapperboard },
    { id: "languages", label: "academy.subjects.languages", icon: Languages }
  ];

  const filteredResources = useMemo(() => {
    return (academyData as AcademyResource[]).filter(res => {
      const matchSearch = (res.title[lang] || res.title.en).toLowerCase().includes(searchQuery.toLowerCase());
      const matchStage = activeStage === "all" || res.stage === activeStage;
      const matchSubject = activeSubject === "all" || res.subject === activeSubject;
      return matchSearch && matchStage && matchSubject;
    });
  }, [searchQuery, activeStage, activeSubject, lang]);

  return (
    <div className="bg-[#F8FAFC] text-foreground min-h-screen">
      <HeroSection 
        fullWidth
        title={t("academy.title")}
        subtitle={t("academy.subtitle")}
        badge={t("hero.badge")}
        images={["https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=1200"]}
      />

      <main className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col xl:flex-row gap-8 mb-16">
             <div className="flex-1 space-y-6">
                <div className="relative w-full shadow-sm rounded-[2rem] bg-white border border-slate-100 overflow-hidden">
                   <Search className={`absolute ${isRTL ? "right-8" : "left-8"} top-1/2 -translate-y-1/2 text-slate-300`} size={24} />
                   <Input 
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)}
                     placeholder={t("academy.searchCurricula")}
                     className={`h-20 ${isRTL ? "pr-20" : "pl-20"} rounded-[2rem] text-xl font-black border-none focus-visible:ring-0 text-slate-900 bg-white placeholder:text-slate-300`}
                   />
                </div>
                <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-hide">
                  {stages.map((stage) => (
                    <button
                      key={stage.id}
                      onClick={() => setActiveStage(stage.id)}
                      className={`flex-shrink-0 px-8 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
                        activeStage === stage.id ? "bg-slate-900 text-white shadow-xl scale-105" : "bg-white border border-slate-100 text-slate-500 hover:bg-slate-50"
                      }`}
                    >
                      {t(stage.label)}
                    </button>
                  ))}
                </div>
             </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
             <div className="space-y-3">
                <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-6 px-4">{t("academy.courseFields")}</h4>
                {subjects.map((sub) => (
                  <button
                    key={sub.id}
                    onClick={() => setActiveSubject(sub.id)}
                    className={`w-full flex items-center gap-4 px-8 py-5 rounded-[2rem] font-black transition-all text-start border-2 ${
                      activeSubject === sub.id ? "bg-primary border-primary text-white shadow-xl scale-105" : "bg-white border-transparent text-slate-500 hover:border-slate-100 hover:bg-slate-50"
                    }`}
                  >
                     <sub.icon size={20} className={activeSubject === sub.id ? "text-white" : "text-primary opacity-40"} />
                     <span className="text-sm">{t(sub.label)}</span>
                  </button>
                ))}
             </div>
             <div className="lg:col-span-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <AnimatePresence mode="popLayout">
                    {filteredResources.map((res) => (
                      <motion.div
                        layout
                        key={res.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                      >
                        <Link 
                          to={res.link}
                          className="group bg-white rounded-[3.5rem] border border-slate-100 overflow-hidden shadow-sm hover:shadow-2xl transition-all flex flex-col h-full"
                        >
                          <div className="aspect-[16/10] relative overflow-hidden">
                             <img src={res.thumbnail} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1500ms]" />
                             <div className="absolute top-6 left-6">
                                <span className="bg-white/90 backdrop-blur-md text-slate-900 text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-xl shadow-lg border border-white">
                                  {t(`academy.stages.${res.stage}`)}
                                </span>
                             </div>
                          </div>
                          <div className="p-10 flex-1 flex flex-col">
                             <div className="text-primary font-black text-[10px] uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-primary" />
                                {t(`academy.subjects.${res.subject}`)}
                             </div>
                             <h3 className="text-2xl font-black mb-4 group-hover:text-primary transition-colors text-slate-900 leading-tight">{res.title[lang] || res.title.en}</h3>
                             <p className="text-slate-500 text-sm font-bold line-clamp-3 mb-10 leading-relaxed flex-1">{res.description[lang] || res.description.en}</p>
                             <div className="mt-auto pt-8 border-t border-slate-50 flex items-center justify-between text-primary font-black text-xs uppercase tracking-[0.2em] group-hover:gap-4 transition-all">
                               {t("academy.enterTrack")}
                               <ChevronRight size={18} className={isRTL ? "rotate-180" : ""} />
                             </div>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
             </div>
          </div>
        </div>
      </main>
      <AcademyCertificatePreview />
      <ReturnToCityButton />
    </div>
  );
};

export default Academy;
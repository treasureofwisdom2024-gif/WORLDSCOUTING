import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  CheckCircle2, 
  Award, 
  Download, 
  ChevronRight, 
  Zap, 
  ShieldCheck, 
  Users, 
  Target,
  Clock,
  BookOpen,
  ArrowRight,
  User as UserIcon
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { jsPDF } from 'jspdf';

interface Video {
  id: string;
  title: string;
  duration: string;
  url: string;
  thumbnail: string;
  description: string;
}

const VIDEOS: Video[] = [
  { 
    id: "v1", 
    title: "مبادئ الكشافة العالمية", 
    duration: "12:45",
    url: "https://www.youtube.com/embed/jZIdS_vV7Hk",
    thumbnail: "https://images.unsplash.com/photo-1526491109672-7474bd63d49b?auto=format&fit=crop&q=80&w=800",
    description: "تعرف على الأسس التربوية والمبادئ الأساسية للحركة الكشفية العالمية."
  },
  { 
    id: "v2", 
    title: "مهارات الحبال والربطات", 
    duration: "18:20",
    url: "https://www.youtube.com/embed/S2pE6Ue6_2U",
    thumbnail: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=800",
    description: "دليل عملي لأهم الربطات الكشفية واستخداماتها في حياة الخلاء."
  },
  { 
    id: "v3", 
    title: "القيادة والعمل الجماعي", 
    duration: "15:10",
    url: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder for actual video
    thumbnail: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800",
    description: "تطوير مهارات القيادة في نظام الطلائع وإدارة المجموعات الصغيرة."
  }
];

const VisualTraining = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === 'ar' ? 'ar' : 'en';
  const isRtl = lang === 'ar';
  
  const [completedVideos, setCompletedVideos] = useState<string[]>([]);
  const [userName, setUserName] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('scout_progress');
    if (saved) setCompletedVideos(JSON.parse(saved));
  }, []);

  const toggleVideoCompletion = (id: string) => {
    const newCompleted = completedVideos.includes(id) 
      ? completedVideos.filter(vidId => vidId !== id)
      : [...completedVideos, id];
    
    setCompletedVideos(newCompleted);
    localStorage.setItem('scout_progress', JSON.stringify(newCompleted));
  };

  const progress = (completedVideos.length / VIDEOS.length) * 100;
  const allCompleted = completedVideos.length === VIDEOS.length;

  const generateCertificate = () => {
    if (!userName) {
      const name = prompt(t("academy.enterName"));
      if (name) setUserName(name);
      else return;
    }

    setIsGenerating(true);
    
    // Create professional jsPDF certificate
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });

    const width = doc.internal.pageSize.getWidth();
    const height = doc.internal.pageSize.getHeight();

    // Background and Borders
    doc.setFillColor(248, 250, 252); // slate-50
    doc.rect(0, 0, width, height, 'F');
    
    // Outer Border
    doc.setDrawColor(98, 37, 153); // Scout Purple
    doc.setLineWidth(5);
    doc.rect(5, 5, width - 10, height - 10);
    
    // Inner Decorative Border
    doc.setDrawColor(255, 215, 0); // Gold
    doc.setLineWidth(1);
    doc.rect(10, 10, width - 20, height - 20);

    // Scout Logo Placeholder (Circle with F)
    doc.setFillColor(98, 37, 153);
    doc.circle(width / 2, 40, 15, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.text("F", width / 2, 45, { align: 'center' });

    // Main Text
    doc.setTextColor(15, 23, 42); // slate-900
    doc.setFontSize(36);
    doc.text("AL-FAHOUD SCOUTING CITY", width / 2, 75, { align: 'center' });
    
    doc.setFontSize(18);
    doc.setTextColor(100, 116, 139); // slate-500
    doc.text("OFFICIAL TRAINING ACADEMY CERTIFICATE", width / 2, 85, { align: 'center' });

    doc.setFontSize(24);
    doc.setTextColor(15, 23, 42);
    doc.text("This is to certify that", width / 2, 105, { align: 'center' });

    doc.setFontSize(48);
    doc.setTextColor(98, 37, 153); // Purple for Name
    doc.text(userName.toUpperCase(), width / 2, 125, { align: 'center' });

    doc.setFontSize(18);
    doc.setTextColor(15, 23, 42);
    doc.text("has successfully completed the course", width / 2, 140, { align: 'center' });

    doc.setFontSize(28);
    doc.text("ADVANCED SCOUT SKILLS & LEADERSHIP", width / 2, 155, { align: 'center' });

    // Date and Signature
    const date = new Date().toLocaleDateString();
    doc.setFontSize(12);
    doc.setTextColor(100, 116, 139);
    doc.text(`Date: ${date}`, 40, 180);
    
    doc.setDrawColor(100, 116, 139);
    doc.line(width - 80, 175, width - 40, 175);
    doc.text("Scout Leader Signature", width - 60, 180, { align: 'center' });

    // Save
    doc.save(`Scout_Certificate_${userName.replace(/\s+/g, '_')}.pdf`);
    setIsGenerating(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20 font-cairo" dir={isRtl ? "rtl" : "ltr"}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="bg-white rounded-[4rem] p-12 md:p-20 shadow-2xl border border-slate-100 mb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="space-y-6 text-center md:text-start max-w-2xl">
              <div className="inline-flex items-center gap-3 bg-primary/10 text-primary px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest">
                <Zap size={16} />
                {t("academy.trainingAcademy")}
              </div>
              <h1 className="text-4xl md:text-7xl font-black text-slate-900 leading-tight tracking-tighter">
                {t("academy.evolveSkills")}
              </h1>
              <p className="text-xl text-slate-500 font-bold leading-relaxed">
                {t("academy.trainingDesc")}
              </p>
            </div>
            
            <div className="bg-slate-900 rounded-[3rem] p-10 text-white min-w-[320px] shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
               <div className="relative z-10 space-y-8">
                  <div className="flex justify-between items-end">
                    <div>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">{t("academy.totalProgress")}</p>
                       <h3 className="text-5xl font-black text-accent">{Math.round(progress)}%</h3>
                    </div>
                    <Award size={48} className={allCompleted ? "text-accent animate-bounce" : "text-slate-700"} />
                  </div>
                  
                  <div className="h-4 bg-white/10 rounded-full overflow-hidden">
                     <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        className="h-full bg-accent shadow-[0_0_20px_rgba(255,215,0,0.5)]" 
                     />
                  </div>
                  
                  <button 
                    disabled={!allCompleted}
                    onClick={generateCertificate}
                    className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-3 ${
                      allCompleted 
                      ? "bg-accent text-slate-900 hover:scale-105 shadow-xl shadow-accent/20" 
                      : "bg-slate-800 text-slate-500 cursor-not-allowed"
                    }`}
                  >
                    {isGenerating ? (
                      <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Download size={18} />
                        {t("academy.claimCertificate")}
                      </>
                    )}
                  </button>
                  
                  <p className="text-[9px] text-center text-slate-500 font-black uppercase tracking-widest">
                    {allCompleted 
                      ? t("academy.congrats") 
                      : t("academy.watchAll")}
                  </p>
               </div>
            </div>
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Player */}
          <div className="lg:col-span-8 space-y-10">
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeVideo?.id || 'empty'}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white rounded-[4rem] overflow-hidden shadow-2xl border border-slate-100"
              >
                {activeVideo ? (
                  <div className="flex flex-col">
                    <div className="aspect-video bg-black relative group">
                      <iframe 
                        className="w-full h-full border-none" 
                        src={`${activeVideo.url}?autoplay=1`} 
                        title={activeVideo.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                    <div className="p-12 space-y-8">
                       <div className="flex items-center justify-between">
                         <div className="space-y-2">
                            <h2 className="text-4xl font-black text-slate-900 leading-tight">{activeVideo.title}</h2>
                            <div className="flex items-center gap-6 text-slate-400 font-black text-[10px] uppercase tracking-widest">
                               <div className="flex items-center gap-2 text-primary"><Clock size={14} /> {activeVideo.duration}</div>
                               <div className="flex items-center gap-2"><BookOpen size={14} /> {t("academy.module")}</div>
                            </div>
                         </div>
                         <button 
                            onClick={() => toggleVideoCompletion(activeVideo.id)}
                            className={`px-8 py-4 rounded-full font-black text-xs uppercase tracking-widest transition-all flex items-center gap-3 ${
                              completedVideos.includes(activeVideo.id)
                              ? "bg-emerald-500 text-white shadow-lg"
                              : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                            }`}
                          >
                            {completedVideos.includes(activeVideo.id) ? (
                              <><CheckCircle2 size={18} /> {t("academy.completed")}</>
                            ) : (
                              <>{t("academy.markAsComplete")}</>
                            )}
                         </button>
                       </div>
                       <p className="text-xl text-slate-600 font-bold leading-relaxed">{activeVideo.description}</p>
                       <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-slate-50">
                          <div className="flex items-center gap-3 text-slate-400 font-black text-[10px] uppercase tracking-widest">
                             <ShieldCheck size={20} className="text-emerald-500" /> {t("academy.verified")}
                          </div>
                          <div className="flex items-center gap-3 text-slate-400 font-black text-[10px] uppercase tracking-widest">
                             <Target size={20} className="text-primary" /> {t("academy.practical")}
                          </div>
                       </div>
                    </div>
                  </div>
                ) : (
                  <div className="aspect-video flex flex-col items-center justify-center p-20 text-center space-y-8">
                    <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center text-slate-200"><Play size={48} /></div>
                    <div>
                      <h3 className="text-3xl font-black text-slate-900 mb-4">{t("academy.selectLesson")}</h3>
                      <p className="text-slate-400 font-bold max-w-sm">{t("academy.startJourney")}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Sidebar - Playlist */}
          <div className="lg:col-span-4 space-y-8">
             <div className="flex items-center gap-4 mb-4">
                <div className="w-1.5 h-6 bg-primary rounded-full" />
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">{t("academy.curriculum")}</h3>
             </div>
             
             <div className="space-y-4">
                {VIDEOS.map((video, idx) => {
                  const isActive = activeVideo?.id === video.id;
                  const isDone = completedVideos.includes(video.id);
                  
                  return (
                    <motion.div 
                      key={video.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveVideo(video)}
                      className={`group p-6 rounded-[2.5rem] border cursor-pointer transition-all flex items-center gap-6 ${
                        isActive 
                        ? "bg-white border-primary shadow-xl shadow-primary/10 ring-4 ring-primary/5" 
                        : "bg-white border-slate-100 hover:border-slate-300"
                      }`}
                    >
                      <div className="relative w-24 h-24 rounded-2xl overflow-hidden shrink-0">
                         <img src={video.thumbnail} className="w-full h-full object-cover" />
                         <div className={`absolute inset-0 flex items-center justify-center ${isActive ? "bg-primary/40" : "bg-black/20 group-hover:bg-primary/20"} transition-all`}>
                            {isDone ? <CheckCircle2 size={24} className="text-white" /> : <Play size={24} className="text-white" />}
                         </div>
                      </div>
                      
                      <div className="flex-grow min-w-0">
                         <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-1">{t("academy.module")} {idx + 1}</p>
                         <h4 className={`text-lg font-black truncate ${isActive ? "text-primary" : "text-slate-800"}`}>{video.title}</h4>
                         <div className="flex items-center gap-3 mt-2">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{video.duration}</span>
                            {isDone && <span className="text-[8px] font-black bg-emerald-100 text-emerald-600 px-2 py-0.5 rounded uppercase">{t("academy.completed")}</span>}
                         </div>
                      </div>
                      
                      <ArrowRight size={20} className={`text-slate-300 group-hover:text-primary transition-all ${isRtl ? "rotate-180" : ""} ${isActive ? "translate-x-2" : ""}`} />
                    </motion.div>
                  );
                })}
             </div>
             
             {/* Certificate Notice if not all done */}
             {!allCompleted && (
               <div className="bg-amber-50 rounded-[2.5rem] p-8 border border-amber-100 space-y-6">
                  <div className="flex items-center gap-4 text-amber-600 font-black uppercase text-[10px] tracking-widest">
                     <Info size={18} className="text-amber-600" />
                     {t("academy.certNote")}
                  </div>
                  <p className="text-amber-800 font-bold leading-relaxed">
                    {t("academy.remainingVideos", { count: VIDEOS.length - completedVideos.length })}
                  </p>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Info = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>
  </svg>
);

export default VisualTraining;
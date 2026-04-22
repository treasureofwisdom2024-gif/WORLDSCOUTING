import { useState, forwardRef } from "react";
import { BookOpen, ExternalLink, Heart, Leaf, Zap, Shield, Award, Users, Flag, Lightbulb, Anchor, Plane, Scale, Star, Rocket, GraduationCap, Handshake, Eye, Landmark, Globe, Sparkles, Loader2, X, ChevronRight, Maximize2 } from "lucide-react";
import { useVoiceAssist } from '../../hooks/useVoiceAssist';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { useAISummary } from '../../hooks/useAISummary';
import { useTranslation } from "react-i18next";
import HeroSection from '../../components/HeroSection';
import { motion, AnimatePresence } from "framer-motion";
import { VirtuosoGrid } from "react-virtuoso";

export interface ContentItem {
  id: number;
  title: string;
  description: string;
  category: string;
  language: string;
  url?: string;
  type?: string;
}

const categoryIcons: Record<string, any> = {
  Inclusion: Heart, Environment: Leaf, Tech: Zap, Safety: Shield,
  Leadership: Award, Skills: Users, Health: Heart, Events: Flag,
  Peace: Globe, Innovation: Lightbulb, Education: BookOpen,
  Management: Scale, Culture: Landmark, Media: Eye, Maritime: Anchor,
  Aviation: Plane, Ethics: Star, Citizenship: Handshake, Survival: Flag,
  Strategy: Rocket, Global: Globe, Service: Handshake, Governance: Scale,
  SDG: GraduationCap, Heritage: Landmark, Quality: Award, Tradition: Flag,
  Space: Rocket, History: BookOpen, Conference: Users, Default: BookOpen,
};

interface Props {
  items: ContentItem[];
  loading: boolean;
}

const LibraryGrid = ({ items, loading }: Props) => {
  const { hoverProps } = useVoiceAssist();
  const { ref, isVisible } = useScrollAnimation();
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const isRTL = lang === "ar";
  const { summarize, summary, loading: summaryLoading, clearSummary } = useAISummary();
  const [activeItemId, setActiveItemId] = useState<number | null>(null);
  const [iframeUrl, setIframeUrl] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const getCategoryIcon = (category: string) => {
    const Icon = categoryIcons[category] || categoryIcons.Default;
    return <Icon size={18} />;
  };

  const handleSummarize = (item: ContentItem) => {
    if (activeItemId === item.id && summary) {
      clearSummary();
      setActiveItemId(null);
      return;
    }
    setActiveItemId(item.id);
    summarize(item.title, item.description, item.category);
  };

  return (
    <div ref={ref} className={`max-w-7xl mx-auto px-6 md:px-8 pb-32 scroll-hidden ${isVisible ? "scroll-visible" : ""}`}>

      {/* Cinematic Hero Section */}
      {!loading && (
        <HeroSection 
          fullWidth
          title={isRTL ? "المقالات والتدوينات" : "Articles & Insights"}
          subtitle={isRTL 
            ? "استكشف أحدث المقالات والبحوث الكشفية العالمية بلغات متعددة." 
            : "Explore the latest global scouting articles and research in multiple languages."}
          badge={isRTL ? "مستودع المعرفة" : "Knowledge Repository"}
          images={[
            "https://images.unsplash.com/photo-1507738978512-35798112892c?q=80&w=1200",
            "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=1200",
            "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1200"
          ]}
        />
      )}

      <div className="mt-16">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="bg-muted animate-pulse rounded-[2rem] h-64" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-[3rem] border-2 border-dashed border-border/50">
            <div className="w-24 h-24 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-6">
              <BookOpen size={48} className="text-muted-foreground/30" />
            </div>
            <h3 className="text-2xl font-black mb-2">{t("library.noResults")}</h3>
            <p className="text-muted-foreground font-medium">{isRTL ? "حاول تغيير كلمات البحث أو الفلاتر." : "Try changing search terms or filters."}</p>
          </div>
        ) : (
          <motion.div variants={containerVariants} initial="hidden" animate="show" className="w-full">
            <VirtuosoGrid
              useWindowScroll
              data={items}
              components={{
                List: forwardRef((props, ref) => (
                  <div {...props} ref={ref as any} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8" />
                )),
                Item: ({ children, ...props }) => <div {...props} className="flex w-full">{children}</div>
              }}
              itemContent={(index, item) => (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: (index % 4) * 0.1 }}
                  className="group w-full rounded-[2rem] border border-border bg-white p-8 flex flex-col hover:border-primary/30 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 shadow-sm"
                  {...hoverProps(item.title)}
                >
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-primary mb-6 bg-primary/5 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-inner">
                    {getCategoryIcon(item.category)}
                  </div>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary px-3 py-1 rounded-lg bg-primary/10">
                      {item.category}
                    </span>
                    <span className="text-[10px] font-black text-muted-foreground bg-muted px-3 py-1 rounded-lg uppercase">
                      {item.language}
                    </span>
                  </div>

                  <h3
                    className="font-black text-foreground text-lg leading-tight mb-4 flex-1 line-clamp-3 group-hover:text-primary transition-colors"
                    dir={item.language === "AR" ? "rtl" : "ltr"}
                    style={{ fontFamily: isRTL ? "Cairo" : "Inter" }}
                  >
                    {item.title}
                  </h3>

                  {activeItemId === item.id && (summaryLoading || summary) && (
                    <div className="mb-6 p-5 bg-primary/5 rounded-2xl text-xs relative border border-primary/10 animate-in fade-in slide-in-from-top-2">
                      {summaryLoading ? (
                        <div className="flex items-center gap-3 text-primary font-bold">
                          <Loader2 size={16} className="animate-spin" />
                          <span>{t("common.loading")}</span>
                        </div>
                      ) : (
                        <>
                          <button onClick={() => { clearSummary(); setActiveItemId(null); }} className="absolute -top-2 -right-2 bg-white p-1 rounded-full shadow-md text-muted-foreground hover:text-foreground border border-border">
                            <X size={14} />
                          </button>
                          <p className="text-foreground/80 leading-relaxed font-medium">{summary}</p>
                        </>
                      )}
                    </div>
                  )}

                  <div className="flex gap-3 mt-auto">
                    <button
                      onClick={() => handleSummarize(item)}
                      disabled={summaryLoading && activeItemId === item.id}
                      className="flex items-center justify-center gap-2 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex-1 bg-secondary/10 text-secondary hover:bg-secondary hover:text-white disabled:opacity-50"
                    >
                      <Sparkles size={14} />
                      {t("library.summarize")}
                    </button>
                    {item.url && (
                      <button
                        onClick={() => setIframeUrl(item.url || null)}
                        className="inline-flex items-center justify-center gap-2 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex-[0.5] text-white bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
                      >
                        <Maximize2 size={14} />
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            />
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {iframeUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl w-full max-w-6xl h-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl relative"
            >
              <div className="flex items-center justify-between p-4 border-b border-border bg-slate-50">
                <h3 className="font-black text-primary">{t("library.preview", "Resource Preview")}</h3>
                <div className="flex gap-2">
                  <a href={iframeUrl} target="_blank" rel="noopener noreferrer" className="p-2 bg-secondary/10 text-secondary rounded-xl hover:bg-secondary hover:text-white transition-colors">
                    <ExternalLink size={20} />
                  </a>
                  <button onClick={() => setIframeUrl(null)} className="p-2 bg-rose-100 text-rose-600 rounded-xl hover:bg-rose-500 hover:text-white transition-colors">
                    <X size={20} />
                  </button>
                </div>
              </div>
              <iframe
                src={iframeUrl}
                className="w-full flex-1 border-0"
                title="Resource Preview"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LibraryGrid;
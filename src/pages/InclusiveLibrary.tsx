import { useState, useMemo, useRef, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { useAccessibility } from '../contexts/AccessibilityContext';
import ReturnToCityButton from '../components/ReturnToCityButton';
import {
  Search, Download, Play, BookOpen, Lock, Sparkles,
  X, FileText, MousePointer2, ChevronDown, Filter,
  Volume2, Eye, Clock, Hash, CheckCircle
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSignLanguage } from '../hooks/useSignLanguage';
import {
  INCLUSIVE_RESOURCES, AGE_GROUPS, ALL_TAGS,
  type InclusiveResource, type AgeGroup,
} from '../data/inclusiveLibrary';

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────────────────
const typeIcon = (type: InclusiveResource["type"]) => {
  if (type === "pdf")         return <FileText      size={16} />;
  if (type === "video")       return <Play          size={16} />;
  if (type === "interactive") return <MousePointer2 size={16} />;
  return <BookOpen size={16} />;
};

const typeBadge = (type: InclusiveResource["type"], isRTL: boolean) => {
  const labels: Record<typeof type, { ar: string; en: string; color: string }> = {
    pdf:         { ar: "PDF",         en: "PDF",         color: "bg-blue-100 text-blue-700" },
    video:       { ar: "فيديو",       en: "Video",       color: "bg-rose-100 text-rose-700" },
    interactive: { ar: "تفاعلي",     en: "Interactive", color: "bg-violet-100 text-violet-700" },
  };
  const b = labels[type];
  return <span className={`text-[9px] font-black uppercase px-2.5 py-1 rounded-full ${b.color}`}>{isRTL ? b.ar : b.en}</span>;
};

// ─────────────────────────────────────────────────────────────────────────────
// RESOURCE CARD
// ─────────────────────────────────────────────────────────────────────────────
interface CardProps {
  res: InclusiveResource;
  lang: string;
  isRTL: boolean;
  accentColor: string;
  gradient: string;
  onHover: (video: string | null) => void;
  t: any;
}

const ResourceCard = ({ res, lang, isRTL, accentColor, gradient, onHover, t }: CardProps) => {
  const [hovered, setHovered] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = useCallback(() => {
    setHovered(true);
    onHover(res.signVideo);
  }, [res.signVideo, onHover]);

  const handleMouseLeave = useCallback(() => {
    setHovered(false);
    onHover(null);
    setVideoPlaying(false);
    videoRef.current?.pause();
  }, [onHover]);

  const title       = res.title[lang as "ar" | "en"]       ?? res.title.en;
  const description = res.description[lang as "ar" | "en"] ?? res.description.en;
  const isFree      = res.access === "free";

  return (
    <article
      className={`
        group relative bg-white/80 backdrop-blur-xl rounded-[3.5rem] border border-white/50 overflow-hidden
        flex flex-col shadow-md hover:shadow-[0_24px_60px_-12px_rgba(0,0,0,0.2)]
        transition-all duration-500 hover:-translate-y-2
        ${hovered ? "ring-4 ring-primary/20" : ""}
      `}
      style={{ "--tw-ring-color": accentColor } as React.CSSProperties}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-label={`${title}`}
    >
      {/* ── Thumbnail ─────────────────────────────────────────────────────── */}
      <div className="relative aspect-[16/9] overflow-hidden bg-muted/20">
        <img
          src={res.thumbnail}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Gradient overlay */}
        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-80 group-hover:opacity-70 transition-opacity duration-500`} />

        {/* Centre icon */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div
            className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-[1.2rem] border border-white/30
              flex items-center justify-center text-white shadow-2xl
              group-hover:scale-110 transition-transform duration-300"
          >
            {typeIcon(res.type)}
          </div>
        </div>

        {/* Badges — top corners */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-20">
          {typeBadge(res.type, isRTL)}
        </div>
        <div className="absolute top-3 right-3 z-20">
          {isFree ? (
            <span className="text-[9px] font-black uppercase px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 flex items-center gap-1">
              <CheckCircle size={10} /> {t("inclusive.free")}
            </span>
          ) : (
            <span className="text-[9px] font-black uppercase px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 flex items-center gap-1">
              <Lock size={10} /> {t("inclusive.premium")}
            </span>
          )}
        </div>

        {/* Duration / pages chip */}
        <div className="absolute bottom-3 left-3 z-20">
          {res.duration && (
            <span className="text-[9px] font-bold bg-black/50 text-white px-2.5 py-1 rounded-full flex items-center gap-1 backdrop-blur-sm">
              <Clock size={9} /> {res.duration}
            </span>
          )}
          {res.pageCount && (
            <span className="text-[9px] font-bold bg-black/50 text-white px-2.5 py-1 rounded-full flex items-center gap-1 backdrop-blur-sm">
              <BookOpen size={9} /> {res.pageCount} {t("inclusive.pp")}
            </span>
          )}
        </div>
      </div>

      {/* ── Body ─────────────────────────────────────────────────────────── */}
      <div className="p-6 flex flex-col flex-1 gap-4" dir={isRTL ? "rtl" : "ltr"}>

        {/* Title */}
        <h3
          className="font-black text-lg leading-tight group-hover:text-primary transition-colors line-clamp-2"
          style={{ fontFamily: isRTL ? "Cairo, sans-serif" : "Inter, sans-serif" }}
        >
          {title}
        </h3>

        {/* Description */}
        <p className="text-xs text-muted-foreground font-medium leading-relaxed line-clamp-3 flex-1">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {res.tags.slice(0, 3).map(tag => (
            <span
              key={tag}
              className="text-[9px] font-black px-2 py-0.5 rounded-full bg-muted text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-auto pt-2 border-t border-border/30">
          {/* Download / Open */}
          <a
            href={res.downloadUrl}
            aria-label={`${t("inclusive.download")} ${title}`}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl text-[11px] font-black uppercase tracking-wider
              bg-primary text-white hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30"
          >
            <Download size={13} />
            {t("inclusive.downloadPDF")}
          </a>

          {/* Watch Video */}
          <a
            href={res.videoUrl}
            aria-label={`${t("inclusive.watch")} ${title}`}
            className="flex items-center justify-center gap-1.5 px-4 py-3 rounded-2xl text-[11px] font-black uppercase tracking-wider
              bg-muted text-muted-foreground hover:bg-secondary hover:text-white transition-all"
          >
            <Play size={13} />
            {t("inclusive.watch")}
          </a>

          {/* Screen reader hint */}
          <button
            aria-label={`${t("inclusive.readAloud")} ${title}`}
            className="p-3 rounded-2xl bg-muted text-muted-foreground hover:bg-violet-100 hover:text-violet-700 transition-all"
          >
            <Volume2 size={13} />
          </button>
        </div>
      </div>
    </article>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// AGE GROUP SECTION HEADER
// ─────────────────────────────────────────────────────────────────────────────
interface SectionHeaderProps {
  group: AgeGroup;
  count: number;
  isRTL: boolean;
  isOpen: boolean;
  onToggle: () => void;
  t: any;
}
const SectionHeader = ({ group, count, isRTL, isOpen, onToggle, t }: SectionHeaderProps) => {
  const meta = AGE_GROUPS[group];
  return (
    <button
      onClick={onToggle}
      className={`
        w-full flex items-center gap-5 p-6 md:p-8 rounded-[3rem] text-white
        bg-gradient-to-r ${meta.gradient}
        shadow-2xl hover:shadow-[0_20px_60px_-10px_rgba(0,0,0,0.3)]
        transition-all duration-300 hover:scale-[1.01] active:scale-[0.99]
        border border-white/10
      `}
      aria-expanded={isOpen}
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Emoji bubble */}
      <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-[1.5rem] flex items-center justify-center text-3xl shrink-0 shadow-inner border border-white/20">
        {meta.emoji}
      </div>

      <div className="flex-1 text-left rtl:text-right">
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-white/60 mb-1">
          {t("inclusive.section")}
        </p>
        <h2 className="text-2xl font-black leading-tight" style={{ fontFamily: isRTL ? "Cairo, sans-serif" : "Inter, sans-serif" }}>
          {meta.label[isRTL ? "ar" : "en"]}
        </h2>
      </div>

      <div className="flex items-center gap-4 shrink-0">
        <span className="text-white/80 text-sm font-black bg-white/10 px-4 py-2 rounded-full border border-white/20">
          {count} {t("inclusive.items")}
        </span>
        <ChevronDown
          size={22}
          className={`text-white/70 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </div>
    </button>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────────────────────────────────────
const InclusiveLibrary = () => {
  const { t, i18n } = useTranslation();
  const { setSignActive } = useAccessibility();
  const { getSignProps } = useSignLanguage();
  const lang  = i18n.language;
  const isRTL = lang === "ar";

  // ── Filter state ──────────────────────────────────────────────────────────
  const [search,      setSearch]      = useState("");
  const [activeTags,  setActiveTags]  = useState<string[]>([]);
  const [accessFilter, setAccessFilter] = useState<"all" | "free" | "premium">("all");
  const [typeFilter,  setTypeFilter]  = useState<"all" | "pdf" | "video" | "interactive">("all");
  const [openGroups,  setOpenGroups]  = useState<Record<AgeGroup, boolean>>({
    cubs: true, scouts: true, rovers: true, leadership: true,
  });

  // ── Filtering logic ───────────────────────────────────────────────────────
  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return INCLUSIVE_RESOURCES.filter(r => {
      const title = (r.title[lang as "ar" | "en"] ?? r.title.en).toLowerCase();
      const desc  = (r.description[lang as "ar" | "en"] ?? r.description.en).toLowerCase();

      const matchSearch = !q || title.includes(q) || desc.includes(q) ||
        r.tags.some(t => t.toLowerCase().includes(q));
      const matchTag    = activeTags.length === 0 || activeTags.every(t => r.tags.includes(t));
      const matchAccess = accessFilter === "all" || r.access === accessFilter;
      const matchType   = typeFilter   === "all" || r.type    === typeFilter;

      return matchSearch && matchTag && matchAccess && matchType;
    });
  }, [search, activeTags, accessFilter, typeFilter, lang]);

  const groupedFiltered = useMemo(() => {
    const g: Record<AgeGroup, InclusiveResource[]> = { cubs: [], scouts: [], rovers: [], leadership: [] };
    filtered.forEach(r => g[r.ageGroup].push(r));
    return g;
  }, [filtered]);

  const ORDER: AgeGroup[] = ["cubs", "scouts", "rovers", "leadership"];

  const toggleTag = (tag: string) =>
    setActiveTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);

  const toggleGroup = (g: AgeGroup) =>
    setOpenGroups(prev => ({ ...prev, [g]: !prev[g] }));

  const clearAll = () => { setSearch(""); setActiveTags([]); setAccessFilter("all"); setTypeFilter("all"); };

  const hasFilters = search || activeTags.length > 0 || accessFilter !== "all" || typeFilter !== "all";

  // ── Sign video trigger ────────────────────────────────────────────────────
  const handleCardHover = useCallback((video: string | null) => {
    setSignActive(!!video);
  }, [setSignActive]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <header className="relative overflow-hidden pt-28 pb-24 px-6" dir={isRTL ? "rtl" : "ltr"}>
        {/* Background blobs */}
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-secondary/8 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-primary bg-primary/10 px-5 py-2.5 rounded-full mb-8 border border-primary/20">
            <Sparkles size={12} />
            {t("inclusive.badge")}
          </span>

          <h1
            className="text-5xl md:text-7xl font-black text-foreground leading-[1.1] mb-6"
            style={{ fontFamily: isRTL ? "Cairo, sans-serif" : "Inter, sans-serif" }}
          >
            {t("inclusive.title")}
          </h1>

          <p className="text-lg text-muted-foreground font-medium max-w-2xl mx-auto leading-relaxed mb-12">
            {t("inclusive.subtitle")}
          </p>

          {/* Stats Row */}
          <div className="flex flex-wrap justify-center gap-8">
            {[
              { v: "24+", key: "resources" },
              { v: "4",   key: "ageGroups" },
              { v: "100%", key: "signLanguage" },
              { v: "∞",   key: "freeAccess" },
            ].map(s => (
              <div key={s.v} className="text-center">
                <p className="text-4xl font-black text-primary">{s.v}</p>
                <p className="text-xs font-bold text-muted-foreground mt-1">{t(`inclusive.${s.key}`)}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* ── SEARCH + FILTERS ──────────────────────────────────────────────── */}
      <div className="sticky top-16 z-40 bg-white/80 backdrop-blur-3xl border-b border-white/50 py-4 px-6 shadow-xl">
        <div className="max-w-7xl mx-auto space-y-4">

          {/* Search row */}
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
            {/* Search input */}
            <div className="relative flex-1">
              <Search
                size={18}
                className={`absolute top-1/2 -translate-y-1/2 text-muted-foreground ${isRTL ? "right-5" : "left-5"}`}
              />
              <input
                type="search"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder={t("inclusive.searchPlaceholder")}
                dir={isRTL ? "rtl" : "ltr"}
                className={`
                  w-full h-14 ${isRTL ? "pr-14 pl-5" : "pl-14 pr-5"}
                  rounded-[1.5rem] bg-muted/50 border border-border/50 text-sm font-medium
                  focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50
                  transition-all placeholder:text-muted-foreground/60
                `}
              />
              {search && (
                <button onClick={() => setSearch("")} className={`absolute top-1/2 -translate-y-1/2 ${isRTL ? "left-4" : "right-4"}`}>
                  <X size={16} className="text-muted-foreground" />
                </button>
              )}
            </div>

            {/* Quick type filter pills */}
            <div className="flex bg-muted p-1.5 rounded-2xl gap-1 shrink-0">
              {(["all", "pdf", "video", "interactive"] as const).map(typeVal => (
                <button
                  key={typeVal}
                  onClick={() => setTypeFilter(typeVal)}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${
                    typeFilter === typeVal ? "bg-white text-primary shadow" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {typeVal === "all" ? t("library.all") : typeVal === "pdf" ? "PDF" : typeVal === "video" ? t("inclusive.video") : t("library.categories.interactive") ?? typeVal}
                </button>
              ))}
            </div>

            {/* Access filter */}
            <div className="flex bg-muted p-1.5 rounded-2xl gap-1 shrink-0">
              {(["all", "free", "premium"] as const).map(a => (
                <button
                  key={a}
                  onClick={() => setAccessFilter(a)}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${
                    accessFilter === a ? "bg-white text-primary shadow" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {a === "all" ? t("library.all") : a === "free" ? t("inclusive.free") : t("inclusive.premium")}
                </button>
              ))}
            </div>

            {/* Clear */}
            {hasFilters && (
              <button
                onClick={clearAll}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl text-[11px] font-black text-destructive bg-destructive/10 hover:bg-destructive hover:text-white transition-all shrink-0"
              >
                <X size={13} /> {t("library.clearFilters")}
              </button>
            )}
          </div>

          {/* Tag chips scrollable */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            <Filter size={14} className="text-muted-foreground shrink-0" />
            {ALL_TAGS.map(tag => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`flex-shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-xl text-[10px] font-black transition-all border ${
                  activeTags.includes(tag)
                    ? "bg-primary text-white border-primary shadow-lg shadow-primary/25"
                    : "bg-white border-border/50 text-muted-foreground hover:border-primary/40 hover:text-primary"
                }`}
              >
                <Hash size={9} />
                {tag.replace("#", "")}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── MAIN CONTENT ──────────────────────────────────────────────────── */}
      <main className="max-w-7xl mx-auto px-6 py-16 pb-32 space-y-16">

        {/* Result count */}
        <div className="flex items-center justify-between" dir={isRTL ? "rtl" : "ltr"}>
          <p className="text-sm font-bold text-muted-foreground">
            {filtered.length} {t(hasFilters ? "inclusive.matching" : "inclusive.available")}
          </p>
          {activeTags.length > 0 && (
            <div className="flex gap-2 flex-wrap">
              {activeTags.map(t => (
                <button key={t} onClick={() => toggleTag(t)}
                  className="text-[10px] font-black px-3 py-1 rounded-full bg-primary/10 text-primary flex items-center gap-1">
                  {t} <X size={10} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Zero results */}
        {filtered.length === 0 && (
          <div className="py-32 text-center space-y-6">
            <div className="w-28 h-28 bg-muted/50 rounded-full flex items-center justify-center mx-auto">
              <BookOpen size={56} className="text-muted-foreground/25" />
            </div>
            <h3 className="text-2xl font-black">{t("inclusive.noResults")}</h3>
            <p className="text-muted-foreground">{t("inclusive.tryAdjusting")}</p>
            <button onClick={clearAll}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-[1.5rem] bg-primary text-white font-black hover:bg-primary/90 transition-all shadow-xl">
              {t("library.clearFilters")}
            </button>
          </div>
        )}

        {/* Sections */}
        {ORDER.map(group => {
          const items = groupedFiltered[group];
          if (items.length === 0) return null;
          const meta  = AGE_GROUPS[group];
          const isOpen = openGroups[group];

          return (
            <section key={group} aria-label={meta.label[isRTL ? "ar" : "en"]}>
              {/* Section header */}
              <SectionHeader
                group={group}
                count={items.length}
                isRTL={isRTL}
                isOpen={isOpen}
                onToggle={() => toggleGroup(group)}
                t={t}
              />

              {/* Cards grid */}
              {isOpen && (
                <div
                  className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-top-4 duration-500"
                  role="list"
                  aria-label={meta.label[isRTL ? "ar" : "en"]}
                >
                  {items.map(res => (
                    <div key={res.id} role="listitem">
                      <ResourceCard
                        res={res}
                        lang={lang}
                        isRTL={isRTL}
                        accentColor={meta.accent}
                        gradient={meta.gradient}
                        onHover={handleCardHover}
                        t={t}
                      />
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}

        {/* Accessibility note banner */}
        <aside
          className="mt-24 bg-gradient-to-r from-violet-600 to-indigo-700 rounded-[3.5rem] p-10 md:p-14 text-white text-center shadow-2xl border border-white/10 relative overflow-hidden"
          aria-label={t("inclusive.accessibilityNote")}
        >
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_30%_50%,white,transparent)]" />
          <div className="relative z-10 space-y-4 max-w-2xl mx-auto">
            <div className="w-16 h-16 bg-white/20 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6">
              <Eye size={30} />
            </div>
            <h2 className="text-3xl font-black" style={{ fontFamily: isRTL ? "Cairo, sans-serif" : "Inter, sans-serif" }}>
              {t("inclusive.fullyInclusive")}
            </h2>
            <p className="text-white/80 leading-relaxed font-medium">
              {t("inclusive.inclusiveDesc")}
            </p>
            <div className="flex flex-wrap gap-3 justify-center pt-4">
              {["WCAG 2.2", t("inclusive.signLanguage"), t("inclusive.audioReading"), t("inclusive.disabilitySupport")].map(b => (
                <span key={b} className="text-[10px] font-black px-4 py-2 rounded-full bg-white/15 border border-white/20 uppercase tracking-wider">
                  {b}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </main>

      <ReturnToCityButton />
    </div>
  );
};

export default InclusiveLibrary;

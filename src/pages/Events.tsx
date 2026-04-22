import { Calendar, MapPin, Clock, Users, ChevronRight, Star, Tent, Anchor, Wind, Heart } from "lucide-react";
import { useTranslation } from "react-i18next";
import HeroSection from '../components/HeroSection';
import { motion } from "framer-motion";
import { useState } from "react";

type EventCategory = "all" | "camp" | "workshop" | "competition" | "community";

interface ScoutEvent {
  id: number;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  date: string;
  dateEnd?: string;
  location: string;
  capacity: number;
  category: EventCategory;
  color: string;
  icon: React.ElementType;
  featured?: boolean;
}

const events: ScoutEvent[] = [
  {
    id: 1,
    titleAr: "معسكر الربيع الكشفي السنوي",
    titleEn: "Annual Spring Scout Camp",
    descAr: "معسكر تدريبي مكثف على مهارات التخييم وبناء الملاجئ وإشعال النار. مفتوح لجميع الأقسام.",
    descEn: "Intensive training camp on camping skills, shelter building, and fire craft. Open to all sections.",
    date: "18 Apr 2026",
    dateEnd: "20 Apr 2026",
    location: "وادي النطرون",
    capacity: 120,
    category: "camp",
    color: "bg-emerald-500",
    icon: Tent,
    featured: true,
  },
  {
    id: 2,
    titleAr: "ورشة الإسعافات الأولية الميدانية",
    titleEn: "Field First Aid Workshop",
    descAr: "تدريب عملي على التعامل مع الحالات الطارئة في الخلاء بإشراف متخصصين معتمدين.",
    descEn: "Hands-on training for emergency response in the wild, supervised by certified specialists.",
    date: "5 May 2026",
    location: "مقر الفهود – الإسكندرية",
    capacity: 40,
    category: "workshop",
    color: "bg-red-500",
    icon: Heart,
  },
  {
    id: 3,
    titleAr: "تنظيف شاطئ المنتزه الوطني",
    titleEn: "National Park Beach Cleanup",
    descAr: "مبادرة بيئية لتنظيف الشاطئ وزرع الوعي البيئي لدى الكشافة والمجتمع المحيط.",
    descEn: "Environmental initiative to clean the beach and raise eco-awareness among scouts and the community.",
    date: "12 May 2026",
    location: "شاطئ المنتزه، الإسكندرية",
    capacity: 80,
    category: "community",
    color: "bg-blue-500",
    icon: Anchor,
  },
  {
    id: 4,
    titleAr: "بطولة العقد والربطات الكشفية",
    titleEn: "Scout Knots Championship",
    descAr: "منافسة تقنية بين طلائع الفهود لاختبار المهارات في فن العقد والربطات الكشفية.",
    descEn: "Technical competition among Fahoud patrols to test skills in scout knots and lashings.",
    date: "25 May 2026",
    location: "مقر الفهود – الإسكندرية",
    capacity: 60,
    category: "competition",
    color: "bg-amber-500",
    icon: Star,
  },
  {
    id: 5,
    titleAr: "معسكر الكشافة البحرية الصيفي",
    titleEn: "Sea Scout Summer Camp",
    descAr: "رحلة إبحار وتجديف مع تدريب على قراءة الخرائط البحرية والبوصلة والإنقاذ المائي.",
    descEn: "Sailing and rowing expedition with training in nautical charts, compass use, and water rescue.",
    date: "10 Jun 2026",
    dateEnd: "15 Jun 2026",
    location: "ميناء الإسكندرية",
    capacity: 35,
    category: "camp",
    color: "bg-cyan-600",
    icon: Anchor,
    featured: true,
  },
  {
    id: 6,
    titleAr: "ورشة الطائرات المسيّرة للكشاف الجوي",
    titleEn: "Drone Workshop for Air Scouts",
    descAr: "تدريب نظري وعملي على تشغيل الطائرات المسيّرة وقواعد السلامة الجوية.",
    descEn: "Theoretical and practical training on drone operation and aviation safety rules.",
    date: "20 Jun 2026",
    location: "مطار الإسكندرية الجديد",
    capacity: 25,
    category: "workshop",
    color: "bg-violet-500",
    icon: Wind,
  },
];

const categories = [
  { id: "all" as EventCategory, labelAr: "الكل", labelEn: "All" },
  { id: "camp" as EventCategory, labelAr: "معسكرات", labelEn: "Camps" },
  { id: "workshop" as EventCategory, labelAr: "ورش عمل", labelEn: "Workshops" },
  { id: "competition" as EventCategory, labelAr: "منافسات", labelEn: "Competitions" },
  { id: "community" as EventCategory, labelAr: "خدمة مجتمعية", labelEn: "Community" },
];

const Events = () => {
  const { i18n } = useTranslation();
  const isRTL = i18n.language.startsWith("ar");
  const [activeCategory, setActiveCategory] = useState<EventCategory>("all");
  const [registeredId, setRegisteredId] = useState<number | null>(null);

  const filtered = events.filter(
    (e) => activeCategory === "all" || e.category === activeCategory
  );

  const featured = events.filter((e) => e.featured);

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-cairo" dir={isRTL ? "rtl" : "ltr"}>
      <HeroSection
        fullWidth
        title={isRTL ? "الأحداث والفعاليات" : "Events & Activities"}
        subtitle={
          isRTL
            ? "انضم إلينا في مغامراتنا القادمة ومعسكراتنا التدريبية لصناعة ذكريات لا تُنسى."
            : "Join us in our upcoming adventures and training camps to create unforgettable memories."
        }
        badge={isRTL ? "شاركونا الحماس" : "Join the Excitement"}
        images={[
          "https://images.unsplash.com/photo-1510440553413-57c50ac7667d?auto=format&fit=crop&q=80&w=1200",
          "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=1200",
          "https://images.unsplash.com/photo-1542385151-efd9000785a0?auto=format&fit=crop&q=80&w=1200",
        ]}
      />

      <main className="max-w-7xl mx-auto px-6 py-16 pb-32">

        {/* Featured Events */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <span className="text-primary font-black text-xs tracking-[0.3em] uppercase mb-4 block">
              {isRTL ? "حدث رئيسي" : "Featured"}
            </span>
            <h2 className="font-black text-4xl md:text-5xl text-slate-900">
              {isRTL ? "الفعاليات البارزة" : "Spotlight Events"}
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {featured.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                className="relative rounded-[3.5rem] overflow-hidden shadow-2xl group cursor-pointer"
              >
                <div className={`absolute inset-0 ${event.color} opacity-90`} />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                <div className="relative z-10 p-12 flex flex-col h-72">
                  <event.icon size={40} className="text-white mb-auto" />
                  <div>
                    <span className="bg-white/20 text-white text-[10px] font-black px-4 py-1.5 rounded-xl uppercase tracking-widest mb-4 inline-block">
                      {isRTL ? "مميز" : "Featured"} ★
                    </span>
                    <h3 className="text-white text-3xl font-black mb-2 leading-tight">
                      {isRTL ? event.titleAr : event.titleEn}
                    </h3>
                    <div className="flex items-center gap-4 text-white/70 text-sm font-bold">
                      <span className="flex items-center gap-1"><Calendar size={14} />{event.date}{event.dateEnd ? ` — ${event.dateEnd}` : ""}</span>
                      <span className="flex items-center gap-1"><MapPin size={14} />{event.location}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-3 mb-10 justify-center">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-2.5 rounded-2xl font-bold transition-all ${
                activeCategory === cat.id
                  ? "bg-primary text-white shadow-lg scale-105"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-primary/50"
              }`}
            >
              {isRTL ? cat.labelAr : cat.labelEn}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-[3.5rem] overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:border-primary/20 transition-all flex flex-col group"
            >
              {/* Color Header */}
              <div className={`${event.color} h-3 w-full`} />

              <div className="p-10 flex flex-col flex-1">
                <div className="flex items-start gap-4 mb-6">
                  <div className={`w-14 h-14 rounded-[1.5rem] ${event.color} bg-opacity-10 flex items-center justify-center shrink-0 shadow-inner`}
                    style={{ background: `${event.color.replace('bg-', '')}20` }}>
                    <event.icon size={26} className="text-slate-700" />
                  </div>
                  <div>
                    <span className={`${event.color} text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-lg`}>
                      {isRTL
                        ? categories.find((c) => c.id === event.category)?.labelAr
                        : categories.find((c) => c.id === event.category)?.labelEn}
                    </span>
                  </div>
                </div>

                <h3 className="font-black text-2xl text-slate-900 mb-3 leading-tight group-hover:text-primary transition-colors">
                  {isRTL ? event.titleAr : event.titleEn}
                </h3>
                <p className="text-slate-500 font-bold leading-relaxed mb-8 flex-1 text-sm">
                  {isRTL ? event.descAr : event.descEn}
                </p>

                <div className="space-y-3 text-sm font-bold text-slate-600 bg-slate-50 p-5 rounded-[2rem] mb-6">
                  <div className="flex items-center gap-3">
                    <Calendar size={15} className="text-primary shrink-0" />
                    <span>{event.date}{event.dateEnd ? ` — ${event.dateEnd}` : ""}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin size={15} className="text-primary shrink-0" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users size={15} className="text-primary shrink-0" />
                    <span>{isRTL ? `الطاقة الاستيعابية: ${event.capacity} مشارك` : `Capacity: ${event.capacity} scouts`}</span>
                  </div>
                </div>

                {registeredId === event.id ? (
                  <div className="bg-emerald-50 border border-emerald-100 rounded-2xl py-4 text-center text-emerald-700 font-black">
                    ✓ {isRTL ? "تم التسجيل بنجاح!" : "Registered Successfully!"}
                  </div>
                ) : (
                  <button
                    onClick={() => setRegisteredId(event.id)}
                    className="w-full bg-slate-900 hover:bg-primary text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2 transition-all shadow-lg group"
                  >
                    {isRTL ? "سجّل الآن" : "Register Now"}
                    <ChevronRight size={18} className={`${isRTL ? "rotate-180" : ""} group-hover:translate-x-1 transition-transform`} />
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Timeline / Coming Soon Teaser */}
        <section className="mt-24 bg-slate-900 rounded-[3.5rem] p-12 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />
          <div className="relative z-10">
            <span className="text-emerald-400 font-black text-xs tracking-[0.3em] uppercase mb-4 block">2026 Roadmap</span>
            <h2 className="text-white font-black text-4xl md:text-5xl mb-6 leading-tight">
              {isRTL ? "خطة فعاليات الفهود لعام 2026" : "Fahoud Events Roadmap 2026"}
            </h2>
            <p className="text-slate-400 font-bold text-lg mb-12 max-w-2xl mx-auto">
              {isRTL
                ? "أكثر من 20 فعالية ومعسكراً وورشة عمل مخططة لهذا العام. ابقَ على اتصال للمزيد من الإعلانات."
                : "Over 20 events, camps, and workshops planned for this year. Stay tuned for more announcements."}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month, i) => (
                <div
                  key={month}
                  className={`px-6 py-3 rounded-2xl font-black text-sm transition-all ${
                    i < 3 ? "bg-primary text-white" : "bg-white/10 text-white/60"
                  }`}
                >
                  {month}
                  {i < 3 && <span className="ms-2 text-xs opacity-70">✓</span>}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Events;

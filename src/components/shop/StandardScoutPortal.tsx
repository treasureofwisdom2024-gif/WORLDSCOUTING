import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { ChevronRight, Wind, Anchor, Trees, Sparkles } from "lucide-react";

const StandardScoutPortal = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const isRTL = lang === "ar";

  const branches = [
    {
      id: "boys",
      path: "/store/standard/boys",
      title: { ar: "الكشافة البرية", en: "Boy Scouts (Land)" },
      subtitle: { ar: "فتيان الكشافة - الزي الكاكي", en: "Khaki Uniform & Field Gear" },
      image: "https://images.unsplash.com/photo-1510074377623-8cf13fb86c08?auto=format&fit=crop&q=80&w=1200",
      color: "bg-[#716040]", // Khaki/Earth
      icon: Trees
    },
    {
      id: "sea",
      path: "/store/standard/sea",
      title: { ar: "الكشافة البحرية", en: "Sea Scouts" },
      subtitle: { ar: "معدات الملاحة والزي الكحلي", en: "Maritime Gear & Navy Uniform" },
      image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&q=80&w=1200",
      color: "bg-[#002B5B]", // Navy
      icon: Anchor
    },
    {
      id: "air",
      path: "/store/standard/air",
      title: { ar: "الكشافة الجوية", en: "Air Scouts" },
      subtitle: { ar: "علوم الطيران والزي السماوي", en: "Aero-Blue Uniforms & Tools" },
      image: "https://images.unsplash.com/photo-1510074377623-8cf13fb86c08?auto=format&fit=crop&q=80&w=1200",
      color: "bg-[#2563EB]", // Aero Blue
      icon: Wind
    },
    {
      id: "guides",
      path: "/store/standard/guides",
      title: { ar: "المرشدات", en: "Girl Guides" },
      subtitle: { ar: "أنشطة المرشدات والزي البنفسجي", en: "Purple Apparel & Outdoor Skills" },
      image: "https://images.unsplash.com/photo-1510074377623-8cf13fb86c08?auto=format&fit=crop&q=80&w=1200",
      color: "bg-[#7E22CE]", // Purple
      icon: Sparkles
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Portal Header */}
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-4xl md:text-6xl font-black text-foreground tracking-tighter" style={{ fontFamily: isRTL ? "Cairo" : "Inter" }}>
          {isRTL ? "قطاعات الكشافة الأساسية" : "Core Scouting Divisions"}
        </h1>
        <p className="text-xl text-muted-foreground font-medium max-w-2xl mx-auto">
          {isRTL 
            ? "اختر القطاع الكشفي لاستعراض الزي الرسمي والمعدات المتخصصة لكل مرحلة." 
            : "Select a scouting branch to browse specialized uniforms and field equipment."}
        </p>
      </div>

      {/* 4 Specialized Blocks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {branches.map((branch) => {
          const Icon = branch.icon;
          return (
            <Link 
              key={branch.id} 
              to={branch.path}
              className="group relative h-[450px] rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-700 hover:-translate-y-2 border-4 border-white"
            >
              {/* Image with Dark Gradient Layer */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={branch.image} 
                  alt={branch.title.en} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className={`absolute inset-0 opacity-60 mix-blend-multiply ${branch.color}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />
              </div>

              {/* Content Layer */}
              <div className="absolute inset-0 z-10 p-10 flex flex-col justify-end items-start text-white">
                <div className="bg-white/20 backdrop-blur-md p-4 rounded-2xl mb-6 group-hover:bg-primary transition-colors duration-500">
                  <Icon size={32} />
                </div>
                
                <h2 className="text-3xl md:text-4xl font-black mb-2 tracking-tight" style={{ fontFamily: isRTL ? "Cairo" : "Inter" }}>
                  {isRTL ? branch.title.ar : branch.title.en}
                </h2>
                
                <p className="text-white/80 font-medium text-lg mb-8 max-w-xs">
                  {isRTL ? branch.subtitle.ar : branch.subtitle.en}
                </p>

                <div className="flex items-center gap-3 bg-white text-black px-6 py-3 rounded-xl font-black text-sm transition-all group-hover:bg-primary group-hover:text-white uppercase tracking-widest">
                  {isRTL ? "استكشاف القسم" : "Explore Division"}
                  <ChevronRight size={18} className={`transition-transform duration-500 group-hover:translate-x-1 ${isRTL ? "rotate-180" : ""}`} />
                </div>
              </div>

              {/* Decorative Accent */}
              <div className="absolute top-8 right-8 w-1.5 h-16 bg-white/30 rounded-full group-hover:bg-white transition-colors duration-500" />
            </Link>
          );
        })}
      </div>

      <div className="mt-20 p-8 rounded-[2rem] bg-muted/30 border border-border/50 text-center">
        <h3 className="text-xl font-bold mb-2">
          {isRTL ? "هل تحتاج إلى مساعدة في تحديد مقاس الزي؟" : "Need help determining uniform sizes?"}
        </h3>
        <p className="text-muted-foreground mb-6">
          {isRTL ? "راجع دليل مقاسات الفهود الرسمي لضمان الملاءمة المثالية." : "Check the official Al-Fahoud size guide to ensure a perfect fit."}
        </p>
        <button className="bg-foreground text-background px-8 py-3 rounded-xl font-black hover:bg-primary transition-colors">
          {isRTL ? "عرض دليل المقاسات" : "View Size Guide"}
        </button>
      </div>
    </div>
  );
};

export default StandardScoutPortal;

import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from '../integrations/supabase/client';
import { useTranslation } from "react-i18next";
import ReturnToCityButton from '../components/ReturnToCityButton';
import { Camera, Play, Megaphone, ArrowRight } from "lucide-react";

interface ScoutGroup {
  id: string;
  name: string;
  name_ar: string;
  description_ar: string | null;
  gradient_from: string;
  gradient_to: string;
  logo_url: string | null;
}

const galleryPhotos = [
  "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1478827536114-da961b7f86d2?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1517164850305-99a3e65bb47e?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1445307806294-bff7f67ff225?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1476611338391-6f395a0ebc7b?w=600&h=400&fit=crop",
];

const announcements = [
  { date: "2026-04-01", title: "معسكر الربيع السنوي — التسجيل مفتوح الآن" },
  { date: "2026-03-20", title: "تخريج دفعة جديدة من قادة الكشافة" },
  { date: "2026-03-10", title: "مشاركة في اليوم العالمي للكشافة" },
  { date: "2026-02-22", title: "احتفال بيوم التأسيس الكشفي" },
];

const GroupMagazine = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const [group, setGroup] = useState<ScoutGroup | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("scout_groups")
      .select("*")
      .eq("is_active", true)
      .then(({ data }: any) => {
        if (data) {
          const found = (data as unknown as ScoutGroup[]).find(
            (g) => g.name.toLowerCase().replace(/\s+/g, "-") === slug
          );
          setGroup(found || null);
        }
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  if (!group) {
    return (
      <div className="min-h-screen bg-background">
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
          <h1 className="text-2xl font-heading font-bold text-foreground">الفوج غير موجود</h1>
          <Link to="/" className="text-primary hover:underline">{t("common.returnToCity")}</Link>
        </div>
      </div>
    );
  }

  const gradient = `linear-gradient(135deg, hsl(${group.gradient_from}), hsl(${group.gradient_to}))`;

  return (
    <div className="min-h-screen bg-background">
      

      {/* Hero Banner */}
      <section
        className="relative min-h-[50vh] flex items-center justify-center pt-20"
        style={{ background: gradient }}
      >
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 text-center text-white space-y-4 px-6">
          <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-4">
            {group.logo_url ? (
              <img src={group.logo_url} alt={group.name_ar} className="w-12 h-12 object-contain" />
            ) : (
              <span className="text-4xl font-bold">{group.name_ar.charAt(0)}</span>
            )}
          </div>
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold">{group.name_ar}</h1>
          <p className="text-xl text-white/80">{group.name}</p>
          {group.description_ar && (
            <p className="text-white/70 max-w-xl mx-auto">{group.description_ar}</p>
          )}
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-6 md:px-8 py-16 space-y-20">
        {/* Masonry Gallery */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <Camera size={24} className="text-primary" />
            <h2 className="text-2xl font-heading font-bold text-foreground">{t("groups.gallery")}</h2>
          </div>
          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {galleryPhotos.map((photo, i) => (
              <div key={i} className="break-inside-avoid rounded-2xl overflow-hidden border border-border/30 group">
                <img
                  src={photo}
                  alt={`${group.name_ar} - ${i + 1}`}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  style={{ height: i % 3 === 0 ? "300px" : i % 3 === 1 ? "220px" : "260px" }}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Video Library */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <Play size={24} className="text-primary" />
            <h2 className="text-2xl font-heading font-bold text-foreground">{t("groups.videoLibrary")}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((v) => (
              <div key={v} className="relative rounded-2xl overflow-hidden aspect-video bg-muted border border-border/30 group cursor-pointer">
                <img
                  src={`https://images.unsplash.com/photo-1517164850305-99a3e65bb47e?w=500&h=300&fit=crop`}
                  alt={`Video ${v}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-secondary/90 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                    <Play size={24} className="text-white ms-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Announcements Timeline */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <Megaphone size={24} className="text-primary" />
            <h2 className="text-2xl font-heading font-bold text-foreground">{t("groups.announcements")}</h2>
          </div>
          <div className="space-y-4">
            {announcements.map((a, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-5 rounded-2xl border border-border/50 bg-card hover:shadow-md transition-shadow"
              >
                <div
                  className="w-3 h-3 rounded-full mt-1.5 shrink-0"
                  style={{ background: gradient }}
                />
                <div>
                  <p className="text-xs text-muted-foreground mb-1">{a.date}</p>
                  <p className="font-medium text-foreground">{a.title}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Back link */}
        <div className="text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-primary font-bold hover:underline"
          >
            <ArrowRight size={18} />
            {t("groups.backToGroups")}
          </Link>
        </div>
      </main>

      <ReturnToCityButton />
    </div>
  );
};

export default GroupMagazine;

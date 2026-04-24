import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from '../integrations/supabase/client';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useTranslation } from "react-i18next";
import { Camera, Play, ArrowLeft } from "lucide-react";

interface ScoutGroup {
  id: string;
  name: string;
  name_ar: string;
  description_ar: string | null;
  gradient_from: string;
  gradient_to: string;
  logo_url: string | null;
}

const placeholderPhotos = [
  "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1478827536114-da961b7f86d2?w=400&h=300&fit=crop",
];

const placeholderVideo = "https://images.unsplash.com/photo-1517164850305-99a3e65bb47e?w=600&h=400&fit=crop";

const GroupShowcase = () => {
  const [groups, setGroups] = useState<ScoutGroup[]>([]);
  const { t } = useTranslation();

  useEffect(() => {
    supabase
      .from("scout_groups")
      .select("id, name, name_ar, description_ar, gradient_from, gradient_to, logo_url")
      .eq("is_active", true)
      .then(({ data }: any) => {
        if (data) setGroups(data as unknown as ScoutGroup[]);
      });
  }, []);

  if (!groups.length) return null;

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-16 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-xs font-bold tracking-widest uppercase">
            {t("groups.gateway")}
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-foreground">
            {t("groups.gateway")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("groups.gatewayDesc")}
          </p>
        </div>

        <div className="space-y-24">
          {groups.map((group) => (
            <GroupSection key={group.id} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
};

const GroupSection = ({ group }: { group: ScoutGroup }) => {
  const { ref, isVisible } = useScrollAnimation();
  const { t, i18n } = useTranslation();
  const slug = group.name.toLowerCase().replace(/\s+/g, "-");
  const isAr = i18n.language === "ar";

  const displayName = isAr ? group.name_ar : group.name;
  const displayDesc = isAr ? group.description_ar : ""; // Assuming English description is managed similarly or omitted if simple

  return (
    <div
      ref={ref}
      className={`scroll-hidden ${isVisible ? "scroll-visible" : ""} font-body`}
    >
      {/* Group header */}
      <div className="flex items-center gap-4 mb-8">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg shrink-0"
          style={{
            background: `linear-gradient(135deg, hsl(${group.gradient_from}), hsl(${group.gradient_to}))`,
          }}
        >
          {group.logo_url ? (
            <img src={group.logo_url} alt={displayName} className="w-8 h-8 object-contain" />
          ) : (
            <span className="text-2xl font-bold text-white">{displayName.charAt(0)}</span>
          )}
        </div>
        <div>
          <h3 className="text-2xl md:text-3xl font-heading font-extrabold text-foreground">
            {displayName}
          </h3>
          <p className="text-sm text-muted-foreground uppercase font-bold tracking-tighter">
            {isAr ? group.name : group.name_ar}
          </p>
        </div>
      </div>

      {displayDesc && (
        <p className="text-muted-foreground mb-8 max-w-2xl font-medium leading-relaxed">
          {displayDesc}
        </p>
      )}

      {/* Bento Grid: 3 photos + 1 video */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {placeholderPhotos.map((photo, i) => (
          <div
            key={i}
            className="relative rounded-2xl overflow-hidden aspect-[4/3] group/img border border-border/30"
          >
            <img
              src={photo}
              alt={`${displayName} - ${t("groups.latestPhotos")} ${i + 1}`}
              className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity" />
            <div className="absolute bottom-3 right-3 rtl:right-auto rtl:left-3 opacity-0 group-hover/img:opacity-100 transition-opacity">
              <Camera size={18} className="text-white" />
            </div>
          </div>
        ))}
        <div className="relative rounded-2xl overflow-hidden aspect-[4/3] md:col-span-1 group/vid border border-border/30 cursor-pointer">
          <img
            src={placeholderVideo}
            alt={`${displayName} - ${t("groups.featuredVideo")}`}
            className="w-full h-full object-cover group-hover/vid:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-secondary/90 flex items-center justify-center shadow-xl">
              <Play size={24} className="text-white ms-1 rtl:me-1 rtl:ms-0" />
            </div>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <Link
        to={`/groups/${slug}/magazine`}
        className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-bold text-sm text-white shadow-lg hover:scale-[0.97] transition-transform"
        style={{
          background: `linear-gradient(135deg, hsl(${group.gradient_from}), hsl(${group.gradient_to}))`,
        }}
      >
        {t("groups.enterHQ")} — {displayName}
        <ArrowLeft size={16} className="rtl:rotate-180" />
      </Link>
    </div>
  );
};

export default GroupShowcase;

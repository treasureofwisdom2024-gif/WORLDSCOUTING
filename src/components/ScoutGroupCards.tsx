import { useEffect, useState } from "react";
import { supabase } from '../integrations/supabase/client';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useVoiceAssist } from '../hooks/useVoiceAssist';
import { Shield, Users } from "lucide-react";

interface ScoutGroup {
  id: string;
  name: string;
  name_ar: string;
  description_ar: string | null;
  gradient_from: string;
  gradient_to: string;
  is_active: boolean;
}

const ScoutGroupCards = () => {
  const [groups, setGroups] = useState<ScoutGroup[]>([]);
  const { ref, isVisible } = useScrollAnimation();
  const { hoverProps } = useVoiceAssist();

  useEffect(() => {
    supabase
      .from("scout_groups")
      .select("id, name, name_ar, description_ar, gradient_from, gradient_to, is_active")
      .eq("is_active", true)
      .then(({ data }: any) => {
        if (data) setGroups(data as unknown as ScoutGroup[]);
      });
  }, []);

  if (!groups.length) return null;

  return (
    <section className="py-20 bg-muted/30">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 md:px-8 scroll-hidden ${isVisible ? "scroll-visible" : ""}`}
      >
        <div className="text-center mb-14 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-xs font-bold tracking-widest uppercase">
            Scout City Gateway
          </span>
          <h2
            className="text-3xl md:text-5xl font-heading font-extrabold text-foreground"
            {...hoverProps("بوابة مدينة الفهود الكشفية")}
          >
            بوابة الأفواج الكشفية
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            اختر فوجك الكشفي وابدأ رحلتك
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {groups.map((group, i) => (
            <button
              key={group.id}
              {...hoverProps(group.name_ar)}
              className="group relative overflow-hidden rounded-3xl border border-border/50 bg-card p-8 text-right transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] hover:border-primary/30"
            >
              {/* Gradient accent bar */}
              <div
                className="absolute top-0 right-0 left-0 h-1.5"
                style={{
                  background: `linear-gradient(to left, hsl(${group.gradient_from}), hsl(${group.gradient_to}))`,
                }}
              />

              {/* Glow */}
              <div
                className="absolute -top-20 -right-20 w-60 h-60 rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-500 blur-3xl"
                style={{ background: `hsl(${group.gradient_from})` }}
              />

              <div className="relative z-10">
                {/* Icon */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg"
                  style={{
                    background: `linear-gradient(135deg, hsl(${group.gradient_from}), hsl(${group.gradient_to}))`,
                  }}
                >
                  {i === 0 ? (
                    <Shield size={28} className="text-white" />
                  ) : (
                    <Users size={28} className="text-white" />
                  )}
                </div>

                <h3 className="font-heading font-extrabold text-xl text-foreground mb-2">
                  {group.name_ar}
                </h3>
                <p className="text-xs text-muted-foreground font-medium mb-3 font-sans">
                  {group.name}
                </p>
                {group.description_ar && (
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {group.description_ar}
                  </p>
                )}

                <div className="mt-6 flex items-center gap-2">
                  <span
                    className="inline-block text-xs font-bold px-4 py-2 rounded-full text-white"
                    style={{
                      background: `linear-gradient(135deg, hsl(${group.gradient_from}), hsl(${group.gradient_to}))`,
                    }}
                  >
                    ادخل البوابة ←
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScoutGroupCards;

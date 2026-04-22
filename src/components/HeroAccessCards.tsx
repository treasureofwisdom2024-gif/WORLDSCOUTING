import { useAccessibility, type AccessMode } from '../contexts/AccessibilityContext';
import { useVoiceAssist } from '../hooks/useVoiceAssist';
import { Users, Eye, Ear, Accessibility } from "lucide-react";
import { useTranslation } from "react-i18next";

const cards: { mode: AccessMode; icon: typeof Users; key: string; gradient: string }[] = [
  {
    mode: "standard",
    icon: Users,
    key: "standard",
    gradient: "from-[hsl(270,100%,25%)] to-[hsl(270,60%,45%)]",
  },
  {
    mode: "audio",
    icon: Eye,
    key: "audio",
    gradient: "from-[hsl(43,65%,42%)] to-[hsl(43,65%,52%)]",
  },
  {
    mode: "sign",
    icon: Ear,
    key: "sign",
    gradient: "from-[hsl(200,100%,33%)] to-[hsl(200,80%,50%)]",
  },
  {
    mode: "motor",
    icon: Accessibility,
    key: "motor",
    gradient: "from-[hsl(153,43%,18%)] to-[hsl(153,35%,35%)]",
  },
];

const HeroAccessCards = () => {
  const { mode, setMode } = useAccessibility();
  const { hoverProps } = useVoiceAssist();
  const { t, i18n } = useTranslation();

  return (
    <section className="relative py-20 md:py-28 overflow-hidden font-body">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8">
        {/* Header */}
        <div className="text-center mb-14 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-xs font-bold tracking-widest uppercase font-heading">
            {t("access.gatewayBadge")}
          </span>
          <h2
            className="text-3xl md:text-5xl font-heading font-extrabold text-foreground"
            {...hoverProps(t("access.title"))}
          >
            {t("access.title")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
            {t("access.desc")}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card) => {
            const Icon = card.icon;
            const active = mode === card.mode;
            const title = t(`access.modes.${card.key}.title`);
            const desc = t(`access.modes.${card.key}.desc`);
            
            return (
              <button
                key={card.mode}
                onClick={() => setMode(card.mode)}
                {...hoverProps(title)}
                className={`group relative rounded-2xl p-6 text-start transition-all duration-300 border backdrop-blur-xl ${
                  active
                    ? "border-primary bg-card shadow-2xl shadow-primary/15 scale-[1.03]"
                    : "border-border/50 bg-card/60 hover:bg-card hover:shadow-xl hover:scale-[1.02]"
                }`}
              >
                {/* Active indicator */}
                {active && (
                  <div className="absolute -top-1 -right-1 rtl:right-auto rtl:-left-1 w-5 h-5 rounded-full bg-secondary border-2 border-background shadow-lg" />
                )}

                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}
                >
                  <Icon size={26} className="text-white" />
                </div>

                {/* Text */}
                <h3 className="font-heading font-bold text-lg text-foreground mb-1">{title}</h3>
                <p className="text-[10px] text-primary uppercase font-bold tracking-tighter mb-3">
                  {card.key === "standard" ? "الوضع القياسي" : 
                   card.key === "audio" ? "المساعدة الصوتية" : 
                   card.key === "sign" ? "لغة الإشارة" : 
                   card.key === "motor" ? "دعم الحركة" : ""}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed font-medium">{desc}</p>

                {/* Active label */}
                {active && (
                  <span className="mt-4 inline-block text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full uppercase tracking-widest">
                    {t("access.active")}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HeroAccessCards;

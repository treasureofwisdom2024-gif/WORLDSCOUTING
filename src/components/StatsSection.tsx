import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Globe } from "lucide-react";
import { useTranslation } from "react-i18next";

const StatsSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useTranslation();

  return (
    <section className="py-24 px-6 md:px-8 max-w-7xl mx-auto font-body">
      <div ref={ref} className={`scroll-hidden ${isVisible ? "scroll-visible" : ""}`}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Large card - purple */}
          <div className="md:col-span-2 bg-primary p-10 md:p-12 rounded-2xl flex flex-col justify-between text-white min-h-[320px] shadow-xl">
            <h2 className="text-3xl md:text-5xl font-heading font-black leading-tight">
              {t("stats.activeScouts")}<br />{t("stats.location")}
            </h2>
            <p className="text-xl text-white/80 max-w-md mt-6 font-medium">
              {t("stats.globalDesc")}
            </p>
          </div>
          {/* Gold stat */}
          <div className="bg-secondary p-10 md:p-12 rounded-2xl text-secondary-foreground flex flex-col justify-center text-center shadow-lg border border-secondary/20">
            <div className="text-6xl font-black mb-2 font-heading">١٥+</div>
            <div className="text-xs font-bold uppercase tracking-widest text-secondary-foreground/70">
              {t("stats.years")}
            </div>
          </div>
          {/* Light stat */}
          <div className="bg-white p-10 md:p-12 rounded-2xl text-foreground flex flex-col justify-center text-center shadow-lg border border-gray-100">
            <div className="text-6xl font-black text-primary mb-2 font-heading">٥٠+</div>
            <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              {t("stats.camps")}
            </div>
          </div>
          {/* Wide SDG card */}
          <div className="md:col-span-2 border border-primary/10 bg-primary/5 p-10 md:p-12 rounded-2xl text-foreground flex items-center gap-8 shadow-sm">
            <div className="flex-1">
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-primary mb-2">
                {t("stats.sdgTitle")}
              </h3>
              <p className="font-medium text-muted-foreground italic">
                {t("stats.sdgDesc")}
              </p>
            </div>
            <Globe size={64} className="text-primary/10 hidden md:block" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;

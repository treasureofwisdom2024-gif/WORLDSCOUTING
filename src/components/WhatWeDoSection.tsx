import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ArrowLeft, Brain, Users, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import heroSlide2 from '../assets/hero-slide-2.jpg';
import { useTranslation } from "react-i18next";

const WhatWeDoSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useTranslation();

  const features = [
    {
      icon: Brain,
      title: t("whatWeDo.features.leadership.title"),
      description: t("whatWeDo.features.leadership.desc"),
      color: "bg-primary/10 text-primary",
    },
    {
      icon: Users,
      title: t("whatWeDo.features.inclusion.title"),
      description: t("whatWeDo.features.inclusion.desc"),
      color: "bg-secondary/10 text-secondary",
    },
    {
      icon: Heart,
      title: t("whatWeDo.features.civic.title"),
      description: t("whatWeDo.features.civic.desc"),
      color: "bg-primary/10 text-primary",
    },
  ];

  return (
    <section className="py-24 bg-surface-container-low font-body">
      <div ref={ref} className={`max-w-7xl mx-auto px-6 md:px-8 scroll-hidden ${isVisible ? "scroll-visible" : ""}`}>
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl lg:text-5xl font-heading font-extrabold text-primary tracking-tight mb-6">
              {t("whatWeDo.title")}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed font-medium">
              {t("whatWeDo.desc")}
            </p>
          </div>
          <Link
            to="/what-we-do"
            className="text-primary font-bold flex items-center gap-2 group mb-2 shrink-0"
          >
            {t("whatWeDo.cta")}
            <ArrowLeft size={16} className="rtl:rotate-180 group-hover:-translate-x-1 rtl:group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image card */}
          <div className="relative rounded-2xl overflow-hidden group aspect-[4/3]">
            <img
              src={heroSlide2}
              alt={t("whatWeDo.features.transformative.title")}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8 md:p-10 text-white">
              <h3 className="text-2xl md:text-3xl font-bold mb-3 font-heading">{t("whatWeDo.features.transformative.title")}</h3>
              <p className="text-white/80 font-medium">{t("whatWeDo.features.transformative.desc")}</p>
            </div>
          </div>

          {/* Feature list */}
          <div className="grid grid-cols-1 gap-10">
            {features.map((feature, i) => (
              <div key={i} className="flex gap-5 items-start">
                <div className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center shrink-0`}>
                  <feature.icon size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-foreground mb-2 font-heading">{feature.title}</h4>
                  <p className="text-muted-foreground leading-relaxed font-medium">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDoSection;

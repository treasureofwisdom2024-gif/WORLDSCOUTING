import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";

interface HeroSliderProps {
  onOpenWiki: (id: string) => void;
}

// Fixed IDs for wiki lookup
const slideIds = [
  "scout-method",
  "woodcraft",
  "camping-survival",
  "leadership",
  "sdgs",
  "promise-law",
  "scout-method", // Using aliases or similar IDs for remaining slides
  "sdgs",
  "scout-method",
  "leadership"
];

const HeroSlider: React.FC<HeroSliderProps> = ({ onOpenWiki }) => {
  const { t } = useTranslation();
  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % 10);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background images */}
      {[...Array(10)].map((_, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={`/assets/images/${index + 1}.jpg`}
            alt={t(`hero.slides.${index}.title`)}
            className="w-full h-full object-cover"
            width={1920}
            height={1080}
            {...(index !== 0 ? { loading: "lazy" as const } : {})}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/40 to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 w-full">
        <div className="max-w-2xl text-white space-y-6">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-white text-xs font-bold tracking-widest uppercase">
            {t(`hero.slides.${current}.badge`)}
          </span>
          <h1
            key={`title-${current}`}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold tracking-tight leading-[1.1] animate-fade-in-up"
          >
            {t(`hero.slides.${current}.title`)}
            {t(`hero.slides.${current}.subtitle`) && (
              <>
                <br />
                <span className="text-gradient-gold">{t(`hero.slides.${current}.subtitle`)}</span>
              </>
            )}
          </h1>
          <p
            key={`desc-${current}`}
            className="text-xl md:text-2xl text-white/85 font-light max-w-xl animate-fade-in"
            style={{ animationDelay: "200ms" }}
          >
            {t(`hero.slides.${current}.description`)}
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={() => onOpenWiki(slideIds[current])}
              className="px-8 py-4 bg-secondary text-white rounded-xl font-bold text-lg hover:bg-secondary/90 transition-all shadow-lg active:scale-95"
            >
              {t("hero.explore")}
            </button>
            <Link
              to="/who-we-are"
              className="px-8 py-4 border-2 border-white/40 text-white rounded-xl font-bold text-lg glass-nav hover:bg-white/10 transition-all"
            >
              {t("hero.watchStory")}
            </Link>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-24 left-8 z-20 flex flex-col gap-2">
        {[...Array(10)].map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2 rounded-full transition-all duration-500 ${
              index === current
                ? "h-10 bg-secondary"
                : "h-2 bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-white/50 animate-bounce">
        <ChevronDown size={36} />
      </div>
    </section>
  );
};

export default HeroSlider;

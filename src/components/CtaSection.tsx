import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useTranslation } from "react-i18next";

// Inline SVG social icons (lucide-react v3 removed brand icons)
const FacebookIcon = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const InstagramIcon = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const TwitterIcon = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const YoutubeIcon = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
  </svg>
);

const socialIcons = [FacebookIcon, InstagramIcon, TwitterIcon, YoutubeIcon];

const CtaSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useTranslation();

  return (
    <section className="py-20 bg-primary overflow-hidden relative font-body">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 md:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 text-white scroll-hidden ${isVisible ? "scroll-visible" : ""}`}
      >
        <div className="text-center md:text-start lg:text-start">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            {t("cta.title")}
          </h2>
          <p className="text-white/70 max-w-md font-medium">
            {t("cta.desc")}
          </p>
        </div>
        <div className="flex gap-4">
          {socialIcons.map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-all text-white border border-white/10"
            >
              <Icon size={22} />
            </a>
          ))}
        </div>
      </div>
      <div className="absolute -left-20 -top-20 w-80 h-80 bg-secondary rounded-full blur-[100px] opacity-15" />
    </section>
  );
};

export default CtaSection;

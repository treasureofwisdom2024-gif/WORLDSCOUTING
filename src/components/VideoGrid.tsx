import { useState } from "react";
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Play } from "lucide-react";
import StealthVideoModal from '../components/StealthVideoModal';
import { useTranslation } from "react-i18next";

const VideoGrid = () => {
  const { t } = useTranslation();
  const { ref, isVisible } = useScrollAnimation();
  const [activeVideo, setActiveVideo] = useState<{ id: string; title: string } | null>(null);

  const videos = [
    {
      id: "l9d5K0-bFBo",
      title: t("whatWeDo.videoGrid.videos.camp.title"),
      description: t("whatWeDo.videoGrid.videos.camp.desc"),
      thumb: `https://img.youtube.com/vi/l9d5K0-bFBo/hqdefault.jpg`,
    },
    {
      id: "7y9gA6E3_98",
      title: t("whatWeDo.videoGrid.videos.history.title"),
      description: t("whatWeDo.videoGrid.videos.history.desc"),
      thumb: `https://img.youtube.com/vi/7y9gA6E3_98/hqdefault.jpg`,
    },
    {
      id: "u7IuI7u_16E",
      title: t("whatWeDo.videoGrid.videos.impact.title"),
      description: t("whatWeDo.videoGrid.videos.impact.desc"),
      thumb: `https://img.youtube.com/vi/u7IuI7u_16E/hqdefault.jpg`,
    },
  ];

  return (
    <>
      <section className="py-24 bg-muted">
        <div ref={ref} className={`max-w-7xl mx-auto px-6 md:px-8 scroll-hidden ${isVisible ? "scroll-visible" : ""}`}>
          <div className="text-center mb-14">
            <span className="text-secondary font-bold text-sm tracking-widest uppercase mb-3 block">
              {t("whatWeDo.videoGrid.badge")}
            </span>
            <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-primary mb-4">
              {t("whatWeDo.videoGrid.title")}
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              {t("whatWeDo.videoGrid.desc")}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {videos.map((video) => (
              <button
                key={video.id}
                onClick={() => setActiveVideo({ id: video.id, title: video.title })}
                className="group text-right"
              >
                <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 shadow-lg bg-foreground/5">
                  <img
                    src={video.thumb}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    draggable={false}
                  />
                  {/* Play overlay */}
                  <div className="absolute inset-0 bg-foreground/20 group-hover:bg-foreground/30 transition-colors flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                      <Play size={28} className="text-primary-foreground mr-[-2px]" />
                    </div>
                  </div>
                </div>
                <h3 className="font-heading font-bold text-foreground text-base mb-1 group-hover:text-primary transition-colors">
                  {video.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {video.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {activeVideo && (
        <StealthVideoModal
          isOpen={!!activeVideo}
          onClose={() => setActiveVideo(null)}
          videoId={activeVideo.id}
          title={activeVideo.title}
        />
      )}
    </>
  );
};

export default VideoGrid;

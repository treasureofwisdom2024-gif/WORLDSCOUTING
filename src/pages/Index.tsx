import { useState } from "react";
import HeroSlider from '../components/HeroSlider';
import HeroSection from '../components/HeroSection';
import HeroAccessCards from '../components/HeroAccessCards';
import { useTranslation } from "react-i18next";
import GroupShowcase from '../components/GroupShowcase';
import StatsSection from '../components/StatsSection';
import WhatWeDoSection from '../components/WhatWeDoSection';
import ScrollingGallery from '../components/ScrollingGallery';
import VideoGrid from '../components/VideoGrid';
import LatestNews from '../components/LatestNews';
import CtaSection from '../components/CtaSection';
import WikiModal from '../components/WikiModal';

const Index = () => {
  const { t, i18n } = useTranslation();
  const [activeWikiId, setActiveWikiId] = useState<string | null>(null);

  const handleOpenWiki = (id: string) => setActiveWikiId(id);
  const handleCloseWiki = () => setActiveWikiId(null);

  return (
    <div className="min-h-screen bg-background font-cairo">
      <main>
        {/* Cinematic Header from the new design - now using a 3s image slider */}
        <HeroSection 
          title={t("hero.title", "عالم الكشافة الرقمي")}
          subtitle={t("hero.subtitle", "مغامرة، مهارة، قيادة")}
          badge={t("hero.badge", "مجموعة الفهود الكشفية")}
          fullWidth={true}
        />
        
        <HeroAccessCards />
        
        {/* We keep the old components as requested: "الشغل القديم كله يشتغل مع الشكل الجديد" */}
        <GroupShowcase />
        <StatsSection />
        <WhatWeDoSection />
        
        {/* New Scrolling Gallery in the middle of the page */}
        <ScrollingGallery />
        
        <VideoGrid />
        
        {/* We also keep the old Hero Slider, maybe below or above the news? 
            Let's keep it right before the latest news as a secondary showcase, 
            or omit it if the video header replaces it. 
            The user said "all old work to run", so we'll keep HeroSlider above CtaSection 
            so nothing is lost. */}
        <HeroSlider onOpenWiki={handleOpenWiki} />
        
        <LatestNews />
        <CtaSection />
      </main>
      
      {/* Global Wiki Modal */}
      <WikiModal id={activeWikiId} onClose={handleCloseWiki} />
    </div>
  );
};

export default Index;

import { useTranslation } from "react-i18next";
import logo from '../assets/logo-leopards.png';
import { Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  badge?: string;
  images: [string, string, string, string];
}

const PageHeader = ({ title, subtitle, badge, images }: PageHeaderProps) => {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === "ar";
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRotation(prev => (prev + 1) % 4);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Shift images by the rotation amount, creating a seamless cycling loop
  const displayImages = [
    images[(0 + rotation) % 4],
    images[(1 + rotation) % 4],
    images[(2 + rotation) % 4],
    images[(3 + rotation) % 4],
  ];

  return (
    <section className="relative w-full pb-16 pt-32 px-6 overflow-hidden border-b border-border/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 relative z-10">
        
        {/* Text Section */}
        <div className="flex-1 text-center md:text-start space-y-6">
          {badge && (
            <div className="inline-flex items-center justify-center md:justify-start gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-black uppercase tracking-wider mx-auto md:mx-0">
              <Sparkles size={16} />
              {badge}
            </div>
          )}
          
          <div className="relative inline-block">
             <img 
               src={logo} 
               alt="Sign Assistant" 
               className={`absolute -top-16 ${isRTL ? "-right-24" : "-left-24"} w-32 h-32 object-contain drop-shadow-2xl animate-bounce-slow hidden md:block hover:scale-110 transition-transform`} 
             />
             <h1 className="text-4xl md:text-5xl font-black tracking-tighter leading-tight mt-10 mb-4" style={{ fontFamily: isRTL ? "Cairo" : "Inter" }}>
               {title}
             </h1>
          </div>
          
          <p className="text-xl md:text-2xl text-muted-foreground font-medium max-w-2xl mx-auto md:mx-0 leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Quad-Image Gallery with Slideshow Logic */}
        <div className="flex-1 w-full relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-10">
               <img src={displayImages[0]} alt="Gallery 1" className="w-full h-48 md:h-64 object-cover rounded-[2rem] shadow-xl hover:scale-110 hover:z-20 relative transition-all duration-700 border border-border/20" />
               <img src={displayImages[1]} alt="Gallery 2" className="w-full h-40 md:h-48 object-cover rounded-[2rem] shadow-xl hover:scale-110 hover:z-20 relative transition-all duration-700 border border-border/20" />
            </div>
            <div className="space-y-4">
               <img src={displayImages[2]} alt="Gallery 3" className="w-full h-40 md:h-48 object-cover rounded-[2rem] shadow-xl hover:scale-110 hover:z-20 relative transition-all duration-700 border border-border/20" />
               <img src={displayImages[3]} alt="Gallery 4" className="w-full h-48 md:h-64 object-cover rounded-[2rem] shadow-xl hover:scale-110 hover:z-20 relative transition-all duration-700 border border-border/20" />
            </div>
          </div>
          {/* Subtle glow behind quad-gallery */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/10 blur-[100px] -z-10 rounded-full pointer-events-none" />
        </div>
      </div>
    </section>
  );
};

export default PageHeader;

import React, { useState, useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronRight, ChevronLeft, ArrowLeft, ArrowRight } from "lucide-react";

const newsItems = [
  { 
    id: "news1", 
    date: "7 أبريل 2026",
    title: "تعيين كريم بن صلاح رئيساً تنفيذياً للاستثمار في IMI لدعم استراتيجية النمو العالمي",
    image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=1200",
    category: "أخبار الشركة"
  },
  { 
    id: "news2", 
    date: "6 أبريل 2026",
    title: "جيف زكور: أبوظبي مركز رائد لرأس المال والذكاء الاصطناعي ونمو الإعلام العالمي",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1200",
    category: "إعلام"
  },
  { 
    id: "news3", 
    date: "25 مارس 2026",
    title: "أكاديمية IMI للإعلام تعلن عن تعيين شنتال صليبا وخالد الحوسني لقيادة المرحلة المقبلة",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=1200",
    category: "أكاديمية"
  },
  { 
    id: "news4", 
    date: "16 مارس 2026",
    title: "IMI تحتفي بالنجاح العالمي لفيلم Hamnet المنتج ضمن محفظة RedBird IMI",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=1200",
    category: "إنتاج"
  }
];

const LatestNews = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";
  
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true, 
    align: "center",
    direction: isRTL ? "rtl" : "ltr"
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, setScrollSnaps, onSelect]);

  return (
    <section className="py-24 bg-[#F9F9F9] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Header Section */}
        <div className="flex justify-between items-end mb-12 border-b border-slate-200 pb-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-2 tracking-tight">
              {isRTL ? "آخر الأخبار" : "Latest News"}
            </h2>
            <div className="w-20 h-1.5 bg-primary rounded-full mt-4" />
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={scrollPrev}
              className="w-12 h-12 rounded-full border border-slate-300 flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all shadow-sm"
            >
              <ChevronLeft size={24} className={isRTL ? "rotate-180" : ""} />
            </button>
            <button 
              onClick={scrollNext}
              className="w-12 h-12 rounded-full border border-slate-300 flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all shadow-sm"
            >
              <ChevronRight size={24} className={isRTL ? "rotate-180" : ""} />
            </button>
          </div>
        </div>

        {/* Carousel Viewport */}
        <div className="embla overflow-hidden" ref={emblaRef}>
          <div className="embla__container flex">
            {newsItems.map((item, index) => {
              const isActive = selectedIndex === index;
              return (
                <div 
                  key={item.id} 
                  className="embla__slide flex-[0_0_100%] md:flex-[0_0_60%] lg:flex-[0_0_45%] px-4 min-w-0"
                >
                  <motion.div 
                    animate={{ 
                      scale: isActive ? 1 : 0.92,
                      opacity: isActive ? 1 : 0.6
                    }}
                    transition={{ duration: 0.5, ease: "circOut" }}
                    className="group cursor-pointer"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden rounded-2xl shadow-xl">
                      <img 
                        src={item.image} 
                        alt="" 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      />
                      <div className="absolute top-4 right-4 z-10">
                        <span className="bg-primary text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-lg">
                          {item.category}
                        </span>
                      </div>
                    </div>
                    
                    <div className="mt-8">
                      <p className="text-slate-400 font-bold text-sm mb-3">
                        {item.date}
                      </p>
                      <h3 className={`text-2xl md:text-3xl font-black text-slate-900 leading-snug transition-colors group-hover:text-primary ${isRTL ? 'font-cairo' : ''}`}>
                        {item.title}
                      </h3>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer / Progress Section */}
        <div className="mt-20 flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Progress Bar */}
          <div className="flex-1 w-full max-w-md h-[2px] bg-slate-200 relative">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-slate-900"
              initial={{ width: 0 }}
              animate={{ 
                width: `${((selectedIndex + 1) / newsItems.length) * 100}%`,
                left: isRTL ? 'auto' : 0,
                right: isRTL ? 0 : 'auto'
              }}
              transition={{ duration: 0.4 }}
            />
          </div>

          {/* View All Button */}
          <button className="flex items-center gap-4 group">
            <span className="w-[1px] h-8 bg-slate-300 group-hover:h-12 transition-all duration-300" />
            <span className="text-lg font-black text-slate-900 uppercase tracking-widest hover:text-primary transition-colors">
              {isRTL ? "عرض الكل" : "View All"}
            </span>
            <div className={`w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all ${isRTL ? 'mr-4' : 'ml-4'}`}>
              {isRTL ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default LatestNews;
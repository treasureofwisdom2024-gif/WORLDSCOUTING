import React from 'react';
import FastMarquee from 'react-fast-marquee';

// Safe extraction for Vite/ESM compatibility
const Marquee = (FastMarquee as any).default || FastMarquee;
import { motion } from 'framer-motion';

const topRowImages = [
  "https://images.unsplash.com/photo-1533240332313-0bc499fbfdb1?auto=format&fit=crop&w=600&q=80", // Able-bodied: Camping/Tent
  "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&w=600&q=80", // Disabled: Wheelchair outdoors
  "https://images.unsplash.com/photo-1544158402-a17ea18b200b?auto=format&fit=crop&w=600&q=80", // Able-bodied: Sea Scouts
  "https://images.unsplash.com/photo-1506869640319-ce1c2472f773?auto=format&fit=crop&w=600&q=80", // Disabled: Inclusive group hiking
  "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=600&q=80", // Able-bodied: Air Scouts / Aviation
  "https://images.unsplash.com/photo-1536622417255-b040e6988880?auto=format&fit=crop&w=600&q=80", // Disabled: Community Sign Language
  "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=600&q=80", // Able-bodied: Boyscouts campfire
  "https://images.unsplash.com/photo-1588075592446-265fd1e6e76f?auto=format&fit=crop&w=600&q=80", // Disabled: Wheelchair leadership
  "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80", // Able-bodied: Map and compass
  "https://images.unsplash.com/photo-1514068574489-503a8eb91592?auto=format&fit=crop&w=600&q=80"  // Disabled: Kids adaptive outdoors
];

const bottomRowImages = [
  "https://images.unsplash.com/photo-1590201683935-430c4ebba891?auto=format&fit=crop&w=600&q=80", // Disabled: Wheelchair racing / sports
  "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=600&q=80", // Able-bodied: Knots / Rope skills
  "https://images.unsplash.com/photo-1629813295822-2615bc0e2ff9?auto=format&fit=crop&w=600&q=80", // Disabled: Wheelchair in nature / camping
  "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=600&q=80", // Able-bodied: Group marching
  "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=600&q=80", // Disabled: Prosthetic leg hiking
  "https://images.unsplash.com/photo-1522066665033-3f7122489155?auto=format&fit=crop&w=600&q=80", // Able-bodied: Bonfire night
  "https://images.unsplash.com/photo-1579548122080-c35fd6820ecb?auto=format&fit=crop&w=600&q=80", // Disabled: Inclusive teamwork
  "https://images.unsplash.com/photo-1464207687429-7505649dae38?auto=format&fit=crop&w=600&q=80", // Able-bodied: Scouting activities
  "https://images.unsplash.com/photo-1544413647-ad54092b76fb?auto=format&fit=crop&w=600&q=80", // Disabled: Inclusive Celebration
  "https://images.unsplash.com/photo-1484807352052-23338990c6c6?auto=format&fit=crop&w=600&q=80"  // Able-bodied: Teamwork hands
];

const ScrollingGallery = () => {
  return (
    <section className="py-24 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-black text-slate-900 mb-6 drop-shadow-sm"
        >
          الكشافة للجميع <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#622599] to-[#0054A6]">ودمج ذوي الهمم</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-xl text-slate-500 font-bold max-w-3xl mx-auto leading-relaxed"
        >
          نؤمن بأن الحركة الكشفية تسع الجميع. نشاطاتنا مصممة لدمج وتمكين ذوي القدرات الخاصة في بيئة تفاعلية وآمنة وممتعة.
        </motion.p>
      </div>

      <div className="flex flex-col gap-6 relative w-full">
        {/* Gradient fades for the edges */}
        <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="w-full">
          <Marquee speed={35} gradient={false} pauseOnHover direction="right" className="overflow-visible py-4">
            {topRowImages.map((src, idx) => (
              <div key={`top-${idx}`} className="mx-2 w-48 h-32 md:w-72 md:h-48 rounded-[1.5rem] overflow-hidden shadow-md border-[3px] border-slate-50 cursor-pointer relative transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:z-20">
                <img src={src} alt="Scouting and Inclusion" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-[#622599]/0 hover:bg-[#622599]/10 transition-colors duration-300" />
              </div>
            ))}
          </Marquee>
        </div>
        
        <div className="w-full">
          <Marquee speed={35} gradient={false} pauseOnHover direction="left" className="overflow-visible py-4">
            {bottomRowImages.map((src, idx) => (
              <div key={`bottom-${idx}`} className="mx-2 w-48 h-32 md:w-72 md:h-48 rounded-[1.5rem] overflow-hidden shadow-md border-[3px] border-slate-50 cursor-pointer relative transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:z-20">
                <img src={src} alt="Scouting and Inclusion" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-[#0054A6]/0 hover:bg-[#0054A6]/10 transition-colors duration-300" />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
};

export default ScrollingGallery;

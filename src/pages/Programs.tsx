
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { 
  LandPlot, Ship, Plane, Flower2, 
  Sprout, Heart, Tent, Rocket, Map,
  ChevronRight, ArrowLeft, ArrowRight,
  Star, Users
} from 'lucide-react';
import HeroSection from '../components/HeroSection';
import { Link } from 'react-router-dom';
import { scoutTypes, programStages, ScoutType } from '../data/programDetails';

const Programs = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as 'ar' | 'en' | 'es';
  const isAr = lang === 'ar';
  
  const [selectedType, setSelectedType] = useState<ScoutType>('land');

  const filteredStages = programStages.filter(stage => stage.type === selectedType);

  const iconMap: Record<string, any> = {
    land: LandPlot,
    sea: Ship,
    air: Plane,
    guides: Flower2,
    Sprout, Heart, Tent, Rocket, Map, Star, Users
  };

  const getIcon = (name: string, isType: boolean = false) => {
    const Icon = isType ? (iconMap[name] || LandPlot) : (iconMap[name] || Heart);
    return <Icon size={isType ? 48 : 24} />;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <HeroSection 
        fullWidth
        title={isAr ? 'البرامج والمراحل الكشفية' : 'Scouting Programs & Stages'}
        subtitle={isAr ? 'اختر جمعيتك الكشفية واستكشف المنهج المخصص لها' : 'Choose your scouting association and explore its curriculum'}
        badge={isAr ? 'المنظومة التعليمية' : 'Educational System'}
        images={["/images/scout-hero.jpg"]}
      />

      {/* Association Selector */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className={`text-3xl md:text-5xl font-black mb-6 ${isAr ? 'font-cairo' : 'font-inter'}`}>
              {isAr ? 'اختر نوع الكشافة' : 'Choose Scouting Type'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {scoutTypes.map((type) => {
                const isSelected = selectedType === type.id;
                const colors: Record<string, string> = {
                  land: 'from-orange-500 to-red-600 shadow-orange-500/20',
                  sea: 'from-blue-500 to-cyan-600 shadow-blue-500/20',
                  air: 'from-purple-500 to-indigo-600 shadow-purple-500/20',
                  guides: 'from-pink-500 to-rose-600 shadow-pink-500/20'
                };
                return (
                  <motion.button
                    key={type.id}
                    whileHover={{ y: -10, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedType(type.id as ScoutType)}
                    className={`
                      relative flex flex-col items-center gap-6 p-10 rounded-[3.5rem] border-2 transition-all duration-500
                      ${isSelected 
                        ? `bg-gradient-to-br ${colors[type.id]} border-white/20 text-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)]` 
                        : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20 hover:bg-white/10'
                      }
                    `}
                  >
                    <div className={`
                      w-24 h-24 rounded-3xl flex items-center justify-center mb-2 transition-all duration-500
                      ${isSelected ? 'bg-white/20 scale-110 rotate-12 shadow-inner' : 'bg-white/5'}
                    `}>
                      {getIcon(type.id, true)}
                    </div>
                    <div className="text-center">
                      <span className={`block font-black text-xl mb-1 ${isAr ? 'font-cairo' : 'font-inter'}`}>{type.title[lang]}</span>
                      <span className={`text-[10px] uppercase tracking-[0.2em] opacity-60 font-black`}>
                        {type.id} Association
                      </span>
                    </div>

                    {/* 3D Indicator dots */}
                    {isSelected && (
                      <motion.div 
                        layoutId="activeDot"
                        className="absolute -bottom-3 w-3 h-3 bg-white rounded-full shadow-[0_0_20px_white]" 
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Stages Grid */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={selectedType}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredStages.length > 0 ? filteredStages.map((stage, idx) => (
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative bg-white/5 border border-white/10 rounded-[3rem] p-10 hover:bg-white/10 hover:border-white/20 transition-all duration-500 overflow-hidden"
                >
                  <div className={`w-16 h-16 ${stage.color} rounded-2xl flex items-center justify-center mb-8 shadow-2xl group-hover:scale-110 transition-transform`}>
                    {getIcon(stage.icon)}
                  </div>
                  <h3 className={`text-2xl font-black mb-2 ${isAr ? 'font-cairo' : 'font-inter'}`}>{stage.title[lang]}</h3>
                  <span className="text-sm font-black text-slate-400 uppercase tracking-widest block mb-4">{stage.age[lang]}</span>
                  <p className="text-slate-400 text-sm leading-relaxed mb-8 h-12 line-clamp-2">{stage.description[lang]}</p>
                  
                  <Link 
                    to={`/programs/${stage.id}`} 
                    className="inline-flex items-center gap-2 text-white font-black text-xs uppercase tracking-widest hover:gap-4 transition-all"
                  >
                    {isAr ? 'استكشف المرحلة' : 'Explore Stage'}
                    {isAr ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
                  </Link>
                  
                  {/* Decorative background number */}
                  <span className="absolute -bottom-10 -right-10 text-[10rem] font-black text-white/5 pointer-events-none group-hover:text-white/10 transition-colors">
                    {idx + 1}
                  </span>
                </motion.div>
              )) : (
                <div className="col-span-full py-20 text-center">
                   <p className="text-slate-500 text-xl font-bold">
                     {isAr ? 'قريباً: سيتم إضافة مراحل هذه الجمعية' : 'Coming Soon: Stages for this association'}
                   </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 text-center">
        <div className="max-w-4xl mx-auto px-6 bg-gradient-to-r from-green-600 to-emerald-600 rounded-[4rem] p-16 shadow-2xl shadow-green-500/20">
          <h2 className={`text-4xl font-black mb-6 ${isAr ? 'font-cairo' : 'font-inter'}`}>
            {isAr ? 'ابدأ رحلتك الكشفية' : 'Start Your Scouting Journey'}
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto font-bold">
            {isAr 
              ? 'سواء كنت في البر أو البحر أو الجو، هناك مكان لك في الحركة الكشفية.' 
              : 'Whether on land, sea, or air, there is a place for you in the scouting movement.'}
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/contact" className="bg-white text-slate-950 px-10 py-5 rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-xl">
              {isAr ? 'سجل الآن' : 'Register Now'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;

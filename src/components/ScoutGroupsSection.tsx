
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Users, Play, ArrowRight, ArrowLeft, Download, FileText, CheckCircle, Mail, Phone, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { scoutGroups } from '../data/groupDetails';

const CinemaStrip = ({ direction = 1, images, duration = 20 }: { direction?: 1 | -1, images: string[], duration?: number }) => {
  // We use 6 sets to ensure the belt is so long that gaps are mathematically impossible
  const repeatedImages = [...images, ...images, ...images, ...images, ...images, ...images];
  
  return (
    <div className="relative w-screen left-1/2 -translate-x-1/2 overflow-hidden py-8 bg-slate-950 select-none">
      <div className="flex whitespace-nowrap">
        <div 
          className={`flex gap-4 w-max animate-cinema-${direction === 1 ? 'right' : 'left'}`}
          style={{ animationDuration: `${duration}s` }}
        >
          {repeatedImages.map((src, i) => (
            <div key={i} className="relative flex-shrink-0 w-[550px] h-[380px] bg-slate-900">
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-12 h-12 border-4 border-green-500/20 border-t-green-500 rounded-full animate-spin" />
              </div>
              <img 
                src={src} 
                alt="" 
                className="relative z-10 w-full h-full object-cover border-x-8 border-slate-900 shadow-2xl"
                loading="eager"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&q=80';
                }}
              />
              {/* Film Strip Holes */}
              <div className="absolute top-2 left-0 w-full flex justify-around px-2 z-20 opacity-40">
                {Array(10).fill(0).map((_, j) => <div key={j} className="w-6 h-6 bg-slate-800 rounded-sm" />)}
              </div>
              <div className="absolute bottom-2 left-0 w-full flex justify-around px-2 z-20 opacity-40">
                {Array(10).fill(0).map((_, j) => <div key={j} className="w-6 h-6 bg-slate-800 rounded-sm" />)}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <style>{`
        @keyframes cinema-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-16.666%); }
        }
        @keyframes cinema-right {
          0% { transform: translateX(-16.666%); }
          100% { transform: translateX(0); }
        }
        .animate-cinema-left {
          animation: cinema-left linear infinite;
          will-change: transform;
        }
        .animate-cinema-right {
          animation: cinema-right linear infinite;
          will-change: transform;
        }
      `}</style>
    </div>
  );
};

const ScoutGroupsSection = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as 'ar' | 'en' | 'es';
  const isAr = lang === 'ar';

  const cinemaImages = [
    'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&q=80',
    'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=800&q=80',
    'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=800&q=80',
    'https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=800&q=80',
    'https://images.unsplash.com/photo-1526662095390-642071068865?w=800&q=80',
    'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&q=80',
    'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80',
    'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80',
    'https://images.unsplash.com/photo-1473649085228-5824829b5fa1?w=800&q=80',
    'https://images.unsplash.com/photo-1527525443983-6e63c77f333c?w=800&q=80',
    'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80',
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80',
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    'https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=800&q=80',
    'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&q=80',
    'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&q=80',
    'https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=800&q=80',
    'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80',
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80',
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
  ];

  const resources = [
    { title: t('accessibility.resource1'), type: 'PDF', size: '4.2 MB', icon: FileText },
    { title: t('accessibility.resource2'), type: 'PDF', size: '2.8 MB', icon: CheckCircle },
    { title: t('accessibility.resource3'), type: 'PDF', size: '5.1 MB', icon: Users },
  ];

  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-xs font-black uppercase tracking-widest mb-4"
          >
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            {isAr ? 'مبادرة الدمج والشمول' : 'Inclusion Initiative'}
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-black text-white leading-tight"
          >
            {isAr ? 'الكشافة للجميع ودمج ذوي الهمم' : 'Scouting for All & Inclusion'}
          </motion.h2>
          <p className="text-xl text-slate-400 font-bold max-w-3xl mx-auto leading-relaxed">
            {isAr 
              ? 'نؤمن بأن الحركة الكشفية تسع الجميع. نشاطاتنا مصممة لدمج وتمكين ذوي القدرات الخاصة مع أقرانهم الأسوياء في بيئة تفاعلية وآمنة وممتعة.' 
              : 'We believe scouting is for everyone. Our activities are designed to include and empower people with special abilities.'}
          </p>
        </div>

        {/* 2 Fast Non-Stop Cinema Belts */}
        <div className="mb-32 space-y-4">
          <CinemaStrip direction={1} images={cinemaImages} duration={25} />
          <CinemaStrip direction={-1} images={cinemaImages} duration={30} />
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
            {scoutGroups.map((group, idx) => (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group relative bg-slate-900/40 border border-white/5 rounded-[4rem] overflow-hidden hover:border-green-500/50 transition-all duration-700 shadow-2xl backdrop-blur-3xl"
              >
                <div className="h-96 relative overflow-hidden">
                  <img 
                    src={group.image} 
                    alt={group.name[lang]} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  
                  <div className="absolute top-8 left-8 right-8 flex justify-between items-start">
                    <div className={`px-5 py-2 rounded-2xl bg-gradient-to-r ${group.color} text-white text-[10px] font-black uppercase tracking-widest shadow-xl`}>
                        {isAr ? 'للأسوياء وذوي الهمم' : 'For Everyone'}
                    </div>
                  </div>
                </div>

                <div className="p-12">
                  <h3 className="text-3xl font-black text-white mb-4">{group.name[lang]}</h3>
                  <p className="text-slate-400 font-bold leading-relaxed mb-10 h-12 line-clamp-2">
                    {group.description[lang]}
                  </p>
                  
                  <div className="flex items-center justify-between pt-8 border-t border-white/5">
                    <div className="flex -space-x-3 rtl:space-x-reverse">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="w-12 h-12 rounded-full border-2 border-slate-950 bg-slate-800 overflow-hidden shadow-xl">
                          <img src={`https://i.pravatar.cc/100?u=${group.id}${i}`} alt="" />
                        </div>
                      ))}
                      <div className="w-12 h-12 rounded-full border-2 border-slate-950 bg-green-600 flex items-center justify-center text-[10px] font-black text-white">
                        +50
                      </div>
                    </div>
                    <Link 
                      to={`/groups/${group.id}`}
                      className="inline-flex items-center gap-3 px-8 py-4 bg-white text-slate-950 rounded-2xl font-black hover:bg-green-500 hover:text-white transition-all hover:scale-105 active:scale-95 shadow-xl"
                    >
                      {isAr ? 'عرض التفاصيل' : 'View Details'}
                      {isAr ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center pt-24 border-t border-white/5">
            <motion.div
              initial={{ opacity: 0, x: isAr ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <h2 className="text-4xl md:text-5xl font-black text-white">
                {isAr ? 'الموارد والأدلة الإرشادية' : 'Resources & Guides'}
              </h2>
              <p className="text-xl text-slate-400 font-bold leading-relaxed">
                {isAr 
                  ? 'نوفر لك كافة الأدلة والوسائل التعليمية اللازمة لدعم ودمج ذوي الهمم في النشاط الكشفي باحترافية.' 
                  : 'We provide all the guides and educational tools needed to support and integrate people with special abilities.'}
              </p>
              <div className="grid gap-4">
                {resources.map((res, idx) => (
                  <div key={idx} className="group flex items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-green-500/10 hover:border-green-500/30 transition-all cursor-pointer">
                    <div className="w-14 h-14 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-400">
                      <res.icon size={28} />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-black text-white mb-1">{res.title}</h4>
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{res.type} • {res.size}</span>
                    </div>
                    <Download className="text-slate-500 group-hover:text-green-400 transition-colors" size={20} />
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: isAr ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="p-12 rounded-[4rem] bg-gradient-to-br from-green-600/20 to-teal-900/20 border border-green-500/20 relative overflow-hidden"
            >
               <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl" />
               <Mail className="text-green-400 mb-8" size={48} />
               <h3 className="text-3xl font-black text-white mb-6">
                 {isAr ? 'تواصل معنا للدمج' : 'Contact Us for Inclusion'}
               </h3>
               <p className="text-slate-300 font-bold leading-relaxed mb-10">
                 {isAr 
                  ? 'هل لديك تساؤل حول كيفية الانضمام أو ترغب في دعم مبادراتنا؟ فريقنا جاهز للرد عليك.' 
                  : 'Have a question about how to join or want to support our initiatives? Our team is ready to answer.'}
               </p>
               <div className="space-y-6 mb-10">
                  <div className="flex items-center gap-4 text-white font-black">
                    <Phone className="text-green-400" size={20} />
                    <span>+20 123 456 7890</span>
                  </div>
                  <div className="flex items-center gap-4 text-white font-black">
                    <MapPin className="text-green-400" size={20} />
                    <span>{isAr ? 'مدينة الفهود الكشفية، القاهرة' : 'Al-Fahoud Scouting City, Cairo'}</span>
                  </div>
               </div>
               <button className="w-full py-5 bg-green-600 text-slate-950 font-black text-xl rounded-2xl hover:bg-green-500 transition-all shadow-xl shadow-green-600/40">
                 {isAr ? 'ارسل رسالة الآن' : 'Send Message Now'}
               </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScoutGroupsSection;


import { useParams, Navigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { 
  Play, Calendar, MapPin, Users, 
  ArrowLeft, ArrowRight, Share2, Info,
  CheckCircle2, Download
} from 'lucide-react';
import { scoutGroups } from '../data/groupDetails';
import HeroSection from '../components/HeroSection';

const GroupDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { i18n } = useTranslation();
  const lang = i18n.language as 'ar' | 'en' | 'es';
  const isAr = lang === 'ar';

  const group = scoutGroups.find(g => g.id === id);

  if (!group) return <Navigate to="/accessibility" />;

  return (
    <div className={`min-h-screen bg-slate-950 text-white ${isAr ? 'font-cairo' : 'font-inter'}`}>
      <HeroSection 
        fullWidth
        title={group.name[lang]}
        subtitle={group.description[lang]}
        badge={isAr ? 'مجموعة كشفية شاملة' : 'Inclusive Scouting Group'}
        images={[group.image]}
      />

      <main className="py-24 max-w-7xl mx-auto px-6">
        <Link to="/accessibility" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-12 font-black text-sm uppercase tracking-widest">
          {isAr ? <ArrowRight size={18} /> : <ArrowLeft size={18} />}
          {isAr ? 'العودة للمبادرة الشاملة' : 'Back to Inclusion Hub'}
        </Link>

        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-20">
            
            {/* Events Section */}
            <section>
              <h2 className="text-3xl font-black mb-10 flex items-center gap-4">
                <span className={`w-2 h-8 bg-gradient-to-b ${group.color} rounded-full`} />
                {isAr ? 'الفعاليات القادمة' : 'Upcoming Events'}
              </h2>
              <div className="space-y-6">
                {group.events.map((event, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
                  >
                    <div>
                      <h3 className="text-xl font-black mb-4 text-white">{event.title[lang]}</h3>
                      <div className="flex flex-wrap gap-6 text-slate-400 font-bold text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar size={18} className="text-primary" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={18} className="text-primary" />
                          <span>{event.location?.[lang] || '...'}</span>
                        </div>
                      </div>
                    </div>
                    <button className="bg-primary text-slate-950 px-8 py-3 rounded-xl font-black hover:scale-105 transition-all">
                      {isAr ? 'سجل الآن' : 'Register Now'}
                    </button>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Videos Section */}
            <section>
              <h2 className="text-3xl font-black mb-10 flex items-center gap-4">
                 <span className={`w-2 h-8 bg-gradient-to-b ${group.color} rounded-full`} />
                 {isAr ? 'معرض الميديا' : 'Media Gallery'}
              </h2>
              <div className="grid sm:grid-cols-2 gap-8">
                {group.videos.map((video, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ scale: 1.02 }}
                    className="group cursor-pointer"
                  >
                    <div className="relative aspect-video rounded-[2rem] overflow-hidden border border-white/10 mb-4 shadow-2xl">
                      <img src={video.thumbnail || group.image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <div className="w-14 h-14 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/20 group-hover:scale-125 transition-all">
                          <Play size={24} className="text-white fill-white" />
                        </div>
                      </div>
                    </div>
                    <h4 className="font-black text-slate-200 group-hover:text-white transition-colors">{video.title[lang]}</h4>
                  </motion.div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-12">
            <div className="bg-white/5 border border-white/10 rounded-[3rem] p-10">
              <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
                <Users size={24} className="text-primary" />
                {isAr ? 'عن المجموعة' : 'About Group'}
              </h3>
              <p className="text-slate-400 leading-relaxed font-bold mb-8">
                {isAr 
                  ? 'تعمل هذه المجموعة تحت مظلة مدينة الفهود الكشفية وتلتزم بكافة معايير الحماية من الأذى والدمج الشامل.' 
                  : 'This group operates under the umbrella of Al-Fahoud Scouting City and adheres to all Safe from Harm and Inclusion standards.'}
              </p>
              <div className="space-y-4">
                 <div className="flex items-center gap-3 text-sm text-slate-300 font-bold">
                    <CheckCircle2 size={18} className="text-green-500" />
                    <span>{isAr ? 'قادة مدربون دولياً' : 'Internally trained leaders'}</span>
                 </div>
                 <div className="flex items-center gap-3 text-sm text-slate-300 font-bold">
                    <CheckCircle2 size={18} className="text-green-500" />
                    <span>{isAr ? 'بيئة آمنة تماماً' : 'Completely safe environment'}</span>
                 </div>
              </div>
            </div>

            <div className={`bg-gradient-to-br ${group.color} rounded-[3rem] p-10 text-white shadow-2xl`}>
              <h4 className="text-xl font-black mb-4">{isAr ? 'انضم للمجموعة' : 'Join Group'}</h4>
              <p className="text-sm font-bold opacity-80 mb-8">{isAr ? 'كن جزءاً من قصة نجاحنا وشارك في بناء مستقبل أكثر شمولية.' : 'Be part of our success story and contribute to a more inclusive future.'}</p>
              <button className="w-full bg-slate-950 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-3 hover:scale-105 transition-all">
                {isAr ? 'تقديم طلب انضمام' : 'Apply to Join'}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default GroupDetail;

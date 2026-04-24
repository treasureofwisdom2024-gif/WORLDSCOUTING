
import { useParams, Navigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, ArrowRight, CheckCircle2, 
  Target, Globe, Lightbulb, Users,
  Heart, BookOpen, CloudRain, Droplets, Mountain, ShieldCheck
} from 'lucide-react';
import { sdgDetails } from '../data/sdgDetails';
import HeroSection from '../components/HeroSection';

const SDGDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { i18n } = useTranslation();
  const lang = i18n.language as 'ar' | 'en' | 'es';
  const isAr = lang === 'ar';

  const sdg = id ? sdgDetails[id] : null;

  if (!sdg) return <Navigate to="/what-we-do" />;

  const iconMap: Record<string, any> = {
    Heart, BookOpen, CloudRain, Droplets, Mountain, ShieldCheck
  };
  const Icon = iconMap[sdg.icon] || Target;

  return (
    <div className={`min-h-screen bg-slate-950 text-white ${isAr ? 'font-cairo' : 'font-inter'}`}>
      <HeroSection 
        fullWidth
        title={sdg.title[lang]}
        subtitle={sdg.description[lang]}
        badge={`SDG Goal ${sdg.number}`}
        images={["https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200"]}
      />

      <main className="py-24 max-w-7xl mx-auto px-6">
        <Link to="/what-we-do" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-12 font-black text-sm uppercase tracking-widest">
          {isAr ? <ArrowRight size={18} /> : <ArrowLeft size={18} />}
          {isAr ? 'العودة لصفحة ماذا نفعل' : 'Back to What We Do'}
        </Link>

        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-20">
            
            {/* Impact Section */}
            <section>
              <div className="flex items-center gap-6 mb-10">
                <div className={`w-20 h-20 ${sdg.color} rounded-3xl flex items-center justify-center shadow-2xl`}>
                  <Icon size={40} className="text-white" />
                </div>
                <div>
                   <h2 className="text-3xl font-black">{isAr ? 'أثر الكشافة' : 'Scout Impact'}</h2>
                   <p className="text-slate-500 font-bold">{isAr ? 'كيف نساهم في هذا الهدف؟' : 'How do we contribute to this goal?'}</p>
                </div>
              </div>
              
              <div className="bg-white/5 border border-white/10 rounded-[3rem] p-12 relative overflow-hidden">
                <Globe className="absolute -bottom-10 -right-10 text-white/5 w-64 h-64" />
                <p className="text-2xl leading-relaxed font-bold text-slate-200 relative z-10">
                  {sdg.scoutImpact[lang]}
                </p>
              </div>
            </section>

            {/* Projects Section */}
            <section>
              <h2 className="text-3xl font-black mb-10 flex items-center gap-4">
                <Lightbulb className="text-yellow-400" size={32} />
                {isAr ? 'مشاريع ميدانية' : 'Field Projects'}
              </h2>
              <div className="grid gap-6">
                {sdg.projects.map((project, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="group bg-slate-900 border border-white/5 p-10 rounded-[3rem] hover:bg-slate-800 transition-all"
                  >
                    <h3 className="text-xl font-black mb-4 group-hover:text-primary transition-colors">{project.title[lang]}</h3>
                    <p className="text-slate-400 font-medium leading-relaxed">{project.desc[lang]}</p>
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
                {isAr ? 'إحصائيات عالمية' : 'Global Stats'}
              </h3>
              <div className="space-y-8">
                 <div className="p-6 bg-slate-900 rounded-2xl border border-white/5">
                    <div className="text-3xl font-black text-green-400 mb-1">2.5B+</div>
                    <div className="text-xs font-black text-slate-500 uppercase tracking-widest">{isAr ? 'ساعة خدمة مجتمعية' : 'Community Service Hours'}</div>
                 </div>
                 <div className="p-6 bg-slate-900 rounded-2xl border border-white/5">
                    <div className="text-3xl font-black text-blue-400 mb-1">173</div>
                    <div className="text-xs font-black text-slate-500 uppercase tracking-widest">{isAr ? 'دولة مشاركة' : 'Participating Countries'}</div>
                 </div>
              </div>
            </div>

            <div className={`p-12 rounded-[3.5rem] bg-gradient-to-br ${sdg.color} text-white shadow-2xl`}>
              <h4 className="text-2xl font-black mb-4">{isAr ? 'خذ خطوة الآن' : 'Take Action Now'}</h4>
              <p className="font-bold opacity-80 mb-10 leading-relaxed">
                {isAr 
                  ? 'كن جزءاً من الحل وساهم بمشروعك الخاص لتحقيق هذا الهدف في مجتمعك.' 
                  : 'Be part of the solution and contribute your own project to achieve this goal in your community.'}
              </p>
              <button className="w-full bg-slate-950 text-white py-5 rounded-2xl font-black hover:scale-105 transition-all flex items-center justify-center gap-3">
                <CheckCircle2 size={20} />
                {isAr ? 'سجل مشروعك' : 'Register Project'}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SDGDetail;

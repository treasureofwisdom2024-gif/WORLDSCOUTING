
import { useParams, Navigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { 
  Play, Book, Download, CheckCircle2, 
  ArrowLeft, ArrowRight, Share2, Info,
  Mountain, Anchor, Wind, Flower2
} from 'lucide-react';
import { programStages, scoutTypes } from '../data/programDetails';
import HeroSection from '../components/HeroSection';

const ProgramDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { i18n } = useTranslation();
  const lang = i18n.language as 'ar' | 'en' | 'es';
  const isAr = lang === 'ar';

  const stage = programStages.find(s => s.id === id);

  if (!stage) return <Navigate to="/programs" />;

  const typeInfo = scoutTypes.find(t => t.id === stage.type);

  const iconMap: Record<string, any> = {
    Mountain, Anchor, Wind, Flower2
  };

  return (
    <div className={`min-h-screen bg-slate-950 text-white ${isAr ? 'font-cairo' : 'font-inter'}`}>
      <HeroSection 
        fullWidth
        title={`${stage.title[lang]} - ${typeInfo?.title[lang]}`}
        subtitle={stage.description[lang]}
        badge={stage.age[lang]}
        images={[stage.videos[0]?.thumbnail || "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200"]}
      />

      <main className="py-24 max-w-7xl mx-auto px-6">
        <Link to="/programs" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-12 font-black text-sm uppercase tracking-widest">
          {isAr ? <ArrowRight size={18} /> : <ArrowLeft size={18} />}
          {isAr ? 'العودة لجميع البرامج' : 'Back to all programs'}
        </Link>

        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-20">
            
            {/* Curriculum */}
            <section>
              <h2 className="text-3xl font-black mb-10 flex items-center gap-4">
                <span className={`w-2 h-8 ${stage.color} rounded-full`} />
                {isAr ? 'المنهج التعليمي للمرحلة' : 'Stage Curriculum'}
              </h2>
              {stage.curriculum.length > 0 ? (
                <div className="grid gap-6">
                  {stage.curriculum.map((module, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 hover:bg-white/[0.08] transition-all"
                    >
                      <h3 className="text-xl font-black mb-6 text-slate-200">{module.title[lang]}</h3>
                      <div className="grid sm:grid-cols-2 gap-4">
                        {module.items.map((item, i) => (
                          <div key={i} className="flex items-center gap-3 text-slate-400 font-bold">
                            <CheckCircle2 size={18} className="text-green-400" />
                            <span>{item[lang]}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="p-12 border-2 border-dashed border-white/10 rounded-[3rem] text-center text-slate-500">
                  {isAr ? 'سيتم إضافة المنهج التفصيلي لهذه المرحلة قريباً' : 'Detailed curriculum for this stage will be added soon'}
                </div>
              )}
            </section>

            {/* Videos */}
            <section>
              <h2 className="text-3xl font-black mb-10 flex items-center gap-4">
                 <span className={`w-2 h-8 ${stage.color} rounded-full`} />
                 {isAr ? 'مكتبة الفيديو' : 'Video Library'}
              </h2>
              <div className="grid sm:grid-cols-2 gap-8">
                {stage.videos.map((video, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ scale: 1.02 }}
                    className="group cursor-pointer"
                  >
                    <div className="relative aspect-video rounded-[2rem] overflow-hidden border border-white/10 mb-4 shadow-2xl">
                      <img src={video.thumbnail} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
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

          <div className="space-y-12">
            <div className="bg-white/5 border border-white/10 rounded-[3rem] p-10">
              <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
                <Book size={24} className="text-primary" />
                {isAr ? 'الكتب والمراجع' : 'Books & Resources'}
              </h3>
              <div className="space-y-6">
                {stage.books.length > 0 ? stage.books.map((book, idx) => (
                  <div key={idx} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 transition-all group">
                    <div className="w-16 h-24 rounded-lg overflow-hidden shrink-0 shadow-lg">
                       <img src={book.cover} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex flex-col justify-between py-1">
                      <h5 className="font-black text-sm text-slate-200 leading-tight mb-2">{book.title[lang]}</h5>
                      <button className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-black text-primary hover:text-white transition-colors">
                        <Download size={14} />
                        {isAr ? 'تحميل PDF' : 'Download PDF'}
                      </button>
                    </div>
                  </div>
                )) : (
                  <p className="text-slate-500 text-sm font-bold">{isAr ? 'لا توجد مراجع متاحة حالياً' : 'No resources available yet'}</p>
                )}
              </div>
            </div>

            <div className={`bg-gradient-to-br from-green-600 to-emerald-700 rounded-[3rem] p-10 text-slate-950`}>
              <h4 className="text-xl font-black mb-4">{isAr ? 'شارك المرحلة' : 'Share Stage'}</h4>
              <p className="text-sm font-bold opacity-80 mb-8">{isAr ? 'ادعُ أصدقاءك لاستكشاف هذا المنهج الكشفي المتميز.' : 'Invite your friends to explore this distinguished scouting curriculum.'}</p>
              <button className="w-full bg-slate-950 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-3 hover:scale-105 transition-all">
                <Share2 size={20} />
                {isAr ? 'مشاركة الآن' : 'Share Now'}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProgramDetail;

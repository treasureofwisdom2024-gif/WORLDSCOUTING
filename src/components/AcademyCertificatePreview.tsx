import { motion } from "framer-motion";
import { Download, Award, ShieldCheck, Printer } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useSignLanguage } from '../hooks/useSignLanguage';

const AcademyCertificatePreview = () => {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === "ar";
  const { getSignProps } = useSignLanguage();

  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="bg-white/80 backdrop-blur-3xl rounded-[4rem] border border-white p-10 md:p-16 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.1)] flex flex-col lg:flex-row items-center gap-16">
          
          {/* Certificate Visual (Cinematic Mockup) */}
          <motion.div 
            initial={{ opacity: 0, rotateY: -20, scale: 0.9 }}
            whileInView={{ opacity: 1, rotateY: 0, scale: 1 }}
            viewport={{ once: true }}
            className="flex-1 w-full max-w-2xl"
          >
            <div className="aspect-[1.414/1] bg-white border-[12px] border-primary/20 p-8 shadow-2xl relative overflow-hidden rounded-xl">
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] opacity-30" />
               <div className="absolute inset-0 border-2 border-primary/10 m-2 rounded-lg" />
               
               <div className="relative z-10 h-full flex flex-col items-center justify-center text-center">
                  <div className="flex justify-between w-full px-4 mb-4">
                     <Award className="text-primary/40" size={32} />
                     <ShieldCheck className="text-primary/40" size={32} />
                  </div>
                  
                  <h4 className="text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-2">Al-Fahoud Academy</h4>
                  <h3 className="text-2xl font-black text-slate-900 mb-1 uppercase tracking-tighter">Certificate of Achievement</h3>
                  <div className="w-16 h-0.5 bg-primary/30 mb-6" />
                  
                  <p className="text-[10px] font-bold text-slate-400 mb-2 uppercase">This certifies that</p>
                  <h2 className="text-3xl font-black text-slate-900 mb-4 border-b border-primary/20 pb-1 px-8">SCOUT NAME</h2>
                  
                  <p className="text-[10px] font-bold text-slate-500 max-w-[80%] leading-relaxed">
                     Has successfully completed the advanced digital scouting curriculum and demonstrated excellence in leadership, survival skills, and technological integration.
                  </p>
                  
                  <div className="mt-auto flex justify-between w-full px-8 opacity-50">
                     <div className="text-center">
                        <div className="h-0.5 w-16 bg-slate-200 mb-1" />
                        <span className="text-[8px] font-black">HEADQUARTERS</span>
                     </div>
                     <div className="text-center">
                        <div className="h-0.5 w-16 bg-slate-200 mb-1" />
                        <span className="text-[8px] font-black">STAMP ID: 000-000</span>
                     </div>
                  </div>
               </div>
            </div>
          </motion.div>

          {/* Call to Action */}
          <div className="flex-1 space-y-8 text-center lg:text-start" dir={isRTL ? "rtl" : "ltr"}>
             <div>
                <span className="bg-primary/10 text-primary px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest border border-primary/20 mb-4 inline-block">
                  {isRTL ? "الاعتماد الأكاديمي" : "Academic Accreditation"}
                </span>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight mb-6" {...getSignProps("scouting")}>
                  {isRTL ? "احصل على شهادتك المعترف بها دولياً" : "Get Your Internationally Recognized Certificate"}
                </h2>
                <p className="text-lg text-slate-500 font-bold leading-relaxed mb-8" {...getSignProps("scouting")}>
                  {isRTL 
                    ? "عند إتمامك لأحد مسارات الأكاديمية بنجاح، ستتمكن من استلام شهادتك الرقمية والمطبوعة الموثقة من قيادة الفهود." 
                    : "Upon successful completion of any Academy track, you will be able to receive your digital and printed certificate, documented by Al-Fahoud leadership."}
                </p>
             </div>

             <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <button 
                  onClick={handlePrint}
                  className="bg-primary text-white px-10 py-5 rounded-[2rem] font-black text-lg shadow-xl shadow-primary/30 hover:scale-105 transition-all flex items-center gap-3"
                  {...getSignProps("scouting")}
                >
                  <Printer size={20} />
                  {isRTL ? "طباعة الشهادة الآن" : "Print Certificate Now"}
                </button>
                <button 
                  className="bg-slate-900 text-white px-10 py-5 rounded-[2rem] font-black text-lg shadow-xl shadow-slate-900/20 hover:bg-primary transition-all flex items-center gap-3"
                  {...getSignProps("scouting")}
                >
                  <Download size={20} />
                  {isRTL ? "تحميل PDF" : "Download PDF"}
                </button>
             </div>
             
             <div className="flex items-center gap-3 text-slate-400 font-bold text-sm bg-slate-50 p-4 rounded-2xl border border-slate-100 w-fit mx-auto lg:mx-0">
                <ShieldCheck size={20} className="text-emerald-500" />
                {isRTL ? "موثقة بختم المؤسسة وسيريال نمبر فريد" : "Verified with official stamp and unique serial number."}
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AcademyCertificatePreview;

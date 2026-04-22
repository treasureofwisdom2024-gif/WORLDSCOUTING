import HeroSection from '../components/HeroSection';
import sdgsImg from '../assets/sdgs-scouts.jpg';
import safeFromHarmImg from '../assets/safe-from-harm.png';
import { Shield, Globe, TreePine, Heart, Droplets, BookOpen, Users, Lightbulb, Tent, Award, HandHeart, ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { useSignLanguage } from '../hooks/useSignLanguage';
import { Link } from "react-router-dom";

const WhatWeDo = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language.startsWith('ar');
  const { getSignProps } = useSignLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const programs = [
    { icon: Tent,      key: "camps",        link: "/events" },
    { icon: Award,     key: "badges",       link: "/visual-training" },
    { icon: Users,     key: "leadership",   link: "/visual-training" },
    { icon: HandHeart, key: "volunteer",    link: "/who-we-are" },
    { icon: BookOpen,  key: "environment",  link: "/academy" },
    { icon: Lightbulb, key: "lifeSkills",   link: "/academy" },
  ];

  const sdgGoals = [
    { icon: Heart, title: t("academy.subjects.sdgs.goal3"), num: "3", color: "bg-green-500", link: "https://sdgs.un.org/goals/goal3" },
    { icon: BookOpen, title: t("academy.subjects.sdgs.goal4"), num: "4", color: "bg-red-500", link: "https://sdgs.un.org/goals/goal4" },
    { icon: Droplets, title: t("academy.subjects.sdgs.goal6"), num: "6", color: "bg-blue-400", link: "https://sdgs.un.org/goals/goal6" },
    { icon: Globe, title: t("academy.subjects.sdgs.goal13"), num: "13", color: "bg-emerald-600", link: "https://sdgs.un.org/goals/goal13" },
    { icon: TreePine, title: t("academy.subjects.sdgs.goal15"), num: "15", color: "bg-green-600", link: "https://sdgs.un.org/goals/goal15" },
    { icon: Users, title: t("academy.subjects.sdgs.goal16"), num: "16", color: "bg-blue-700", link: "https://sdgs.un.org/goals/goal16" },
  ];

  const safeFromHarmPrinciples = t("whatWeDo.sfhPrinciples", { returnObjects: true }) as string[];

  return (
    <div className="min-h-screen">

      <HeroSection 
        fullWidth
        title={t("whatWeDo.title")}
        subtitle={t("whatWeDo.desc")}
        badge={t("whatWeDo.badge")}
        images={[
          "https://images.unsplash.com/photo-1523580494863-6f30312248d5?auto=format&fit=crop&q=80&w=1200",
          "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200",
          "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200"
        ]}
        zoomDuration={6}
      />

      <section className="py-24 bg-slate-50">
        <div className="container px-4">
          <div className="text-center mb-20">
            <span className="text-primary font-black text-xs tracking-[0.3em] uppercase mb-4 block" {...getSignProps("scouting")}>{t("whatWeDo.ourPrograms")}</span>
            <h2 className="font-black text-4xl md:text-6xl text-slate-900 mb-6 leading-tight" {...getSignProps("scouting")}>
              {t("whatWeDo.title")}
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto font-bold" {...getSignProps("scouting")}>
              {t("whatWeDo.integratedDesign")}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
            {programs.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={p.link}
                  className="block bg-white/80 backdrop-blur-xl rounded-[3.5rem] p-10 shadow-lg border border-white/50 hover:shadow-2xl hover:border-primary/30 transition-all duration-300 group h-full"
                >
                  <div className="w-16 h-16 rounded-[2rem] bg-emerald-50 border border-emerald-100 flex items-center justify-center mb-8 shadow-inner group-hover:bg-primary/10 transition-colors">
                    <p.icon size={32} className="text-primary" />
                  </div>
                  <h3 className="font-black text-2xl text-slate-900 mb-4 group-hover:text-primary transition-colors" {...getSignProps("scouting")}>
                    {t(`whatWeDo.programs.${p.key}.title`)}
                  </h3>
                  <p className="text-slate-500 leading-relaxed font-bold mb-6" {...getSignProps("scouting")}>
                    {t(`whatWeDo.programs.${p.key}.desc`)}
                  </p>
                  <div className="flex items-center gap-2 text-primary font-black text-sm opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <span>{isRTL ? "اكتشف أكثر" : "Learn more"}</span>
                    <ArrowIcon size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-900 border-t-8 border-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none" />
        <div className="container px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <span className="text-emerald-400 font-black text-xs tracking-[0.3em] uppercase block" {...getSignProps("scouting")}>Scouts for SDGs</span>
              <h2 className="font-black text-4xl md:text-5xl text-white leading-tight" {...getSignProps("scouting")}>
                {t("whatWeDo.sdgTitle")}
              </h2>
              <p className="text-slate-400 leading-relaxed text-lg font-bold" {...getSignProps("scouting")}>
                {t("whatWeDo.sdgDesc")}
              </p>
              <div className="grid grid-cols-2 gap-4">
                {sdgGoals.map((g, i) => (
                  <a 
                    key={i} 
                    href={g.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 bg-slate-800/80 backdrop-blur-sm rounded-[1.5rem] p-4 border border-white/10 shadow-sm hover:shadow-lg hover:border-emerald-500/50 transition-all cursor-pointer group/sdg" 
                    {...getSignProps("scouting")}
                  >
                    <div className={`w-10 h-10 ${g.color} rounded-xl flex items-center justify-center text-sm font-black text-white shrink-0 shadow-lg group-hover/sdg:scale-110 transition-transform`}>
                      {g.num}
                    </div>
                    <span className="text-white font-black text-sm group-hover/sdg:text-emerald-400 transition-colors">{g.title}</span>
                  </a>
                ))}
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30, rotateY: -10 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, rotateY: -5 }}
              className="rounded-[3.5rem] overflow-hidden shadow-2xl shadow-emerald-900/20 border-[12px] border-white/10"
            >
              <img src={sdgsImg} alt="Scouts for SDGs" className="w-full h-[500px] object-cover hover:scale-110 transition-transform duration-[2000ms]" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="container px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-5 gap-16 items-start">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="lg:col-span-2 space-y-6"
              >
                <motion.img 
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  src={safeFromHarmImg} alt="Safe from Harm" className="w-40 h-40 mx-auto lg:mx-0 mb-8 drop-shadow-2xl" 
                />
                <span className="text-primary font-black text-xs tracking-[0.3em] uppercase block" {...getSignProps("scouting")}>Safe from Harm</span>
                <h2 className="font-black text-4xl text-slate-900 leading-tight" {...getSignProps("scouting")}>
                  {t("whatWeDo.safeFromHarmTitle")}
                </h2>
                <p className="text-slate-500 leading-relaxed text-lg font-bold" {...getSignProps("scouting")}>
                  {t("whatWeDo.safeFromHarmDesc")}
                </p>
              </motion.div>
              <div className="lg:col-span-3">
                <div className="grid gap-6">
                  {Array.isArray(safeFromHarmPrinciples) && safeFromHarmPrinciples.map((p, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ scale: 1.02, x: 10 }}
                      className="flex items-start gap-6 bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-8 border border-white/50 shadow-lg hover:shadow-2xl hover:border-primary/30 transition-all cursor-pointer"
                      {...getSignProps("scouting")}
                    >
                      <div className="w-14 h-14 rounded-[1.5rem] bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0 mt-1 shadow-inner">
                        <Shield className="text-primary" size={24} />
                      </div>
                      <p className="text-slate-900 font-bold leading-relaxed text-lg mt-3">{p}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default WhatWeDo;

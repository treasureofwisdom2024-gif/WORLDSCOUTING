
import HeroSection from '../components/HeroSection';
import leadershipImg from '../assets/leadership.jpg';
import { Compass, Users, BookOpen, Flame, Star, Heart, TreePine, Award, ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { useSignLanguage } from '../hooks/useSignLanguage';
import { Link } from "react-router-dom";

const WhoWeAre = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language.startsWith('ar');
  const { getSignProps } = useSignLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const scoutMethodElements = [
    { icon: Compass, key: "law",         link: "/what-we-do" },
    { icon: Users,   key: "patrol",      link: "/events" },
    { icon: BookOpen,key: "doing",       link: "/visual-training" },
    { icon: Flame,   key: "outdoors",    link: "/events" },
    { icon: Star,    key: "symbolic",    link: "/academy" },
    { icon: Heart,   key: "service",     link: "/what-we-do" },
    { icon: TreePine,key: "progression", link: "/visual-training" },
    { icon: Award,   key: "adult",       link: "/who-we-are" },
  ];

  return (
    <div className={`min-h-screen ${isRTL ? 'font-cairo' : 'font-inter'}`}>

      <HeroSection 
        fullWidth
        title={t("whoWeAre.title")}
        subtitle={t("whoWeAre.subtitle")}
        badge={t("whoWeAre.badge")}
        images={[
          "https://images.unsplash.com/photo-1544413647-ad54092b76fb?auto=format&fit=crop&q=80&w=1200",
          "https://images.unsplash.com/photo-1522066665033-3f7122489155?auto=format&fit=crop&q=80&w=1200"
        ]}
      />

      <section className="py-24 bg-slate-50">
        <div className="container px-4">
          <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Link
                to="/what-we-do"
                className="block bg-white/80 backdrop-blur-xl rounded-[3.5rem] p-12 shadow-lg border border-white/50 hover:shadow-2xl hover:border-primary/30 transition-all duration-300 group h-full"
              >
                <div className="w-16 h-16 rounded-[2rem] bg-emerald-50 flex items-center justify-center mb-8 shadow-inner border border-emerald-100 group-hover:bg-primary/10 transition-colors">
                  <Compass className="text-emerald-600" size={32} />
                </div>
                <h2 className="font-black text-3xl text-slate-900 mb-6 group-hover:text-primary transition-colors" {...getSignProps("scouting")}>{t("whoWeAre.vision")}</h2>
                <p className="text-slate-600 leading-relaxed text-lg font-bold mb-6" {...getSignProps("scouting")}>
                  {t("whoWeAre.visionDesc")}
                </p>
                <div className="flex items-center gap-2 text-primary font-black text-sm opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <span>{t("whoWeAre.readMore")}</span>
                  <ArrowIcon size={16} />
                </div>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Link
                to="/what-we-do"
                className="block bg-white/80 backdrop-blur-xl rounded-[3.5rem] p-12 shadow-lg border border-white/50 hover:shadow-2xl hover:border-secondary/30 transition-all duration-300 group h-full"
              >
                <div className="w-16 h-16 rounded-[2rem] bg-indigo-50 flex items-center justify-center mb-8 shadow-inner border border-indigo-100 group-hover:bg-indigo-100 transition-colors">
                  <Star className="text-indigo-600" size={32} />
                </div>
                <h2 className="font-black text-3xl text-slate-900 mb-6 group-hover:text-indigo-600 transition-colors" {...getSignProps("scouting")}>{t("whoWeAre.mission")}</h2>
                <p className="text-slate-600 leading-relaxed text-lg font-bold mb-6" {...getSignProps("scouting")}>
                  {t("whoWeAre.missionDesc")}
                </p>
                <div className="flex items-center gap-2 text-indigo-600 font-black text-sm opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <span>{t("whoWeAre.readMore")}</span>
                  <ArrowIcon size={16} />
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-900 border-t-8 border-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none" />
        <div className="container px-4 relative z-10">
          <div className="text-center mb-20">
            <span className="text-emerald-400 font-black text-xs tracking-[0.3em] uppercase mb-4 block" {...getSignProps("scouting")}>WOSM Standards</span>
            <h2 className="font-black text-4xl md:text-6xl text-white mb-6 leading-tight" {...getSignProps("scouting")}>
              {t("whoWeAre.scoutMethod")}
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto font-bold" {...getSignProps("scouting")}>
              {t("whoWeAre.scoutMethodDesc")}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {scoutMethodElements.map((el, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={el.link}
                  className="flex flex-col bg-slate-800/80 backdrop-blur-xl rounded-[3rem] p-8 shadow-xl border border-white/10 hover:border-emerald-500/50 hover:shadow-emerald-500/20 transition-all duration-300 group h-full"
                >
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:bg-emerald-500 text-emerald-400 group-hover:text-white transition-all duration-300 shadow-inner">
                    <el.icon size={28} />
                  </div>
                  <h3 className="font-black text-xl text-slate-100 mb-4 group-hover:text-emerald-400 transition-colors" {...getSignProps("scouting")}>
                    {t(`whoWeAre.methodElements.${el.key}.title`)}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed font-bold flex-1" {...getSignProps("scouting")}>
                    {t(`whoWeAre.methodElements.${el.key}.desc`)}
                  </p>
                  <div className="flex items-center gap-1.5 text-emerald-400 font-black text-xs mt-6 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                    <span>{t("whoWeAre.explore")}</span>
                    <ArrowIcon size={12} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="container px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, x: -30, rotateY: 10 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="rounded-[3.5rem] overflow-hidden shadow-2xl shadow-slate-900/20 border-[12px] border-white"
            >
              <img src={leadershipImg} alt="Scouting Leadership" className="w-full h-[500px] object-cover hover:scale-110 transition-transform duration-[2000ms]" />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <span className="text-primary font-black text-xs tracking-[0.3em] uppercase block" {...getSignProps("scouting")}>{t("whoWeAre.leadershipModel")}</span>
              <h2 className="font-black text-4xl md:text-5xl text-slate-900 leading-tight" {...getSignProps("scouting")}>
                {t("whoWeAre.leadershipModel")}
              </h2>
              <div className="space-y-6 text-slate-600 leading-relaxed text-lg font-bold">
                <p {...getSignProps("scouting")}>
                  {t("whoWeAre.leadershipDesc")}
                </p>
                <div className="p-6 bg-white rounded-3xl shadow-xl shadow-primary/5 border border-primary/20 italic text-slate-800" {...getSignProps("scouting")}>
                  {t("whoWeAre.quote")}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default WhoWeAre;

import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    Heart,
    Users,
    Settings,
    HandHeart,
    Sparkles,
    BookOpen,
    FileText,
    Shield,
    ArrowRight,
    CheckCircle,
    Star,
    Send,
    Accessibility as AccessIcon,
    Download,
    Target,
    Zap,
    Scale,
    Ear,
    Brain,
    Eye
} from 'lucide-react';

const Accessibility = () => {
    const { t, i18n } = useTranslation();
    const isAr = i18n.language === 'ar';

    const stats = [
        { label: t('accessibility.stats.members'), value: '15%', icon: Users },
        { label: t('accessibility.stats.countries'), value: '85+', icon: Target },
        { label: t('accessibility.stats.leaders'), value: '5000+', icon: Users },
        { label: t('accessibility.stats.programs'), value: '200+', icon: Zap },
    ];

    const pillars = [
        { icon: AccessIcon, title: t('accessibility.pillar1Title'), desc: t('accessibility.pillar1Desc'), color: 'from-blue-500 to-cyan-600' },
        { icon: Ear, title: t('accessibility.pillar2Title'), desc: t('accessibility.pillar2Desc'), color: 'from-purple-500 to-violet-600' },
        { icon: Users, title: t('accessibility.pillar3Title'), desc: t('accessibility.pillar3Desc'), color: 'from-emerald-500 to-green-600' },
        { icon: Sparkles, title: t('accessibility.pillar4Title'), desc: t('accessibility.pillar4Desc'), color: 'from-orange-500 to-amber-600' },
        { icon: Zap, title: t('accessibility.pillar5Title'), desc: t('accessibility.pillar5Desc'), color: 'from-red-500 to-rose-600' },
        { icon: Scale, title: t('accessibility.pillar6Title'), desc: t('accessibility.pillar6Desc'), color: 'from-indigo-500 to-blue-600' },
    ];

    const stories = [
        { 
            name: t('accessibility.story1Name'), 
            country: t('accessibility.story1Country'), 
            type: t('accessibility.story1Type'), 
            text: t('accessibility.story1Text'),
            image: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=800&q=80',
            icon: Star
        },
        { 
            name: t('accessibility.story2Name'), 
            country: t('accessibility.story2Country'), 
            type: t('accessibility.story2Type'), 
            text: t('accessibility.story2Text'),
            image: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=800&q=80',
            icon: Users
        },
        { 
            name: t('accessibility.story3Name'), 
            country: t('accessibility.story3Country'), 
            type: t('accessibility.story3Type'), 
            text: t('accessibility.story3Text'),
            image: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=800&q=80',
            icon: Eye
        },
    ];

    const resources = [
        { title: t('accessibility.resource1'), type: 'PDF', size: '4.2 MB', icon: FileText },
        { title: t('accessibility.resource2'), type: 'PDF', size: '2.8 MB', icon: CheckCircle },
        { title: t('accessibility.resource3'), type: 'PDF', size: '5.1 MB', icon: Users },
        { title: t('accessibility.resource4'), type: 'DOCX', size: '1.5 MB', icon: BookOpen },
    ];

    return (
        <div className="min-h-screen bg-slate-950 text-white selection:bg-green-500/30 font-cairo">
            {/* Hero Section */}
            <section className="relative min-h-[85vh] flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img 
                        src="https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=1600&q=80" 
                        alt="Inclusive Scouting" 
                        className="w-full h-full object-cover opacity-40 scale-105" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/40" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-green-500/10 via-transparent to-transparent" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-20">
                    <motion.div
                        initial={{ opacity: 0, x: isAr ? 50 : -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl"
                    >
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-3 px-6 py-2.5 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-sm font-black mb-8 backdrop-blur-xl"
                        >
                            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                            {t('accessibility.subtitle')}
                        </motion.div>

                        <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter">
                            {t('accessibility.heroTitle')}
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-300 leading-relaxed mb-12 max-w-2xl font-medium">
                            {t('accessibility.heroSubtitle')}
                        </p>

                        <div className="flex flex-wrap gap-6">
                            <button className="px-10 py-5 bg-green-600 text-slate-950 font-black text-xl rounded-2xl hover:bg-green-500 transition-all shadow-xl shadow-green-600/30 hover:scale-105 active:scale-95">
                                {t('accessibility.discoverMore')}
                            </button>
                            <Link to="/treehouse" className="px-10 py-5 bg-white/5 backdrop-blur-xl border border-white/20 text-white font-black text-xl rounded-2xl hover:bg-white/10 transition-all hover:scale-105 active:scale-95">
                                {t('accessibility.joinInitiative')}
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="relative z-20 -mt-16 mb-24">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {stats.map((stat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="p-8 rounded-[2.5rem] bg-slate-900/80 backdrop-blur-2xl border border-white/5 text-center shadow-2xl"
                            >
                                <div className="text-4xl md:text-5xl font-black text-green-400 mb-3">{stat.value}</div>
                                <div className="text-slate-400 text-sm font-bold leading-tight">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Vision Section */}
            <section className="py-24 bg-slate-950">
                <div className="max-w-5xl mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="p-16 rounded-[4rem] bg-gradient-to-br from-green-600/20 to-teal-900/20 border border-green-500/20 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl" />
                        <Target className="mx-auto text-green-400 mb-8" size={64} />
                        <h2 className="text-4xl md:text-5xl font-black mb-8">{t('accessibility.visionTitle')}</h2>
                        <p className="text-2xl md:text-3xl text-slate-200 leading-relaxed font-bold">
                            {t('accessibility.visionText')}
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Pillars Section */}
            <section className="py-24 bg-slate-900/30">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-20 space-y-4">
                        <h2 className="text-4xl md:text-6xl font-black">{t('accessibility.pillarsTitle')}</h2>
                        <p className="text-xl text-slate-400 font-bold">{t('accessibility.pillarsSubtitle')}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {pillars.map((pillar, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group p-10 rounded-[3rem] bg-slate-900/50 border border-white/5 hover:border-green-500/30 transition-all duration-500"
                            >
                                <div className={`w-20 h-20 mb-8 bg-gradient-to-br ${pillar.color} rounded-3xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform`}>
                                    <pillar.icon className="text-white" size={36} />
                                </div>
                                <h3 className="text-2xl font-black mb-4 group-hover:text-green-400 transition-colors">{pillar.title}</h3>
                                <p className="text-slate-400 leading-relaxed font-medium">{pillar.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stories Section */}
            <section className="py-24 bg-slate-950 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-20 space-y-4">
                        <h2 className="text-4xl md:text-6xl font-black">{t('accessibility.storiesTitle')}</h2>
                        <p className="text-xl text-slate-400 font-bold">{t('accessibility.storiesSubtitle')}</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                        {stories.map((story, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: idx % 2 === 0 ? 30 : -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="group bg-slate-900/40 border border-white/5 rounded-[3.5rem] overflow-hidden"
                            >
                                <div className="h-72 relative overflow-hidden">
                                    <img src={story.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={story.name} />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                                    <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                                        <div className="px-4 py-2 bg-slate-950/80 backdrop-blur-xl rounded-2xl border border-white/10 text-xs font-black uppercase tracking-widest text-green-400">
                                            {story.country}
                                        </div>
                                        <div className="px-4 py-2 bg-green-600 rounded-2xl text-slate-950 text-xs font-black">
                                            {story.type}
                                        </div>
                                    </div>
                                </div>
                                <div className="p-10 text-center">
                                    <story.icon className="mx-auto text-green-400 mb-6" size={48} />
                                    <h3 className="text-2xl font-black mb-4">{story.name}</h3>
                                    <p className="text-slate-400 leading-relaxed font-bold italic">
                                        "{story.text}"
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Resources Section */}
            <section className="py-24 bg-slate-900/30">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-4xl md:text-6xl font-black">{t('accessibility.resourcesTitle')}</h2>
                        <p className="text-xl text-slate-400 font-bold">{t('accessibility.resourcesSubtitle')}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {resources.map((res, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="group flex items-center gap-6 p-8 rounded-[2.5rem] bg-slate-900/60 border border-white/5 hover:bg-slate-800/80 transition-all cursor-pointer"
                            >
                                <div className="w-16 h-16 shrink-0 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-400 group-hover:bg-green-600 group-hover:text-slate-950 transition-all">
                                    <res.icon size={32} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-xl font-black mb-1 truncate">{res.title}</h3>
                                    <div className="flex items-center gap-3 text-sm font-bold text-slate-400">
                                        <span>{res.type}</span>
                                        <span className="w-1 h-1 rounded-full bg-slate-600" />
                                        <span>{res.size}</span>
                                    </div>
                                </div>
                                <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-slate-400 group-hover:border-green-500 group-hover:text-green-400 transition-all">
                                    <Download size={20} />
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-32 bg-slate-950">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-10"
                    >
                        <h2 className="text-5xl md:text-7xl font-black leading-tight">
                            {t('accessibility.contactTitle')}
                        </h2>
                        <p className="text-2xl text-slate-300 font-medium">
                            {t('accessibility.contactText')}
                        </p>
                        <div className="flex flex-wrap justify-center gap-6 pt-6">
                            <button className="px-14 py-6 bg-green-600 text-slate-950 font-black text-2xl rounded-[2rem] hover:bg-green-500 transition-all shadow-2xl shadow-green-600/40">
                                {t('accessibility.contactButton')}
                            </button>
                            <button className="px-14 py-6 bg-white/5 backdrop-blur-xl border border-white/20 text-white font-black text-2xl rounded-[2rem] hover:bg-white/10 transition-all">
                                {t('accessibility.downloadGuide')}
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Accessibility;

import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    Heart,
    Users,
    Settings,
    HandHeart,
    Sparkles,
    BookOpen,
    FileText,
    MessageCircle,
    Shield,
    ArrowRight,
    CheckCircle,
    Star,
    Send,
    Accessibility as AccessIcon,
    Eye,
    Ear,
    Brain
} from 'lucide-react';

const Accessibility = () => {
    const { t, i18n } = useTranslation();
    const isAr = i18n.language === 'ar';

    const principles = [
        { icon: Heart, title: t('accessibility.principle1Title'), desc: t('accessibility.principle1Desc'), color: 'from-purple-500 to-violet-600' },
        { icon: Settings, title: t('accessibility.principle2Title'), desc: t('accessibility.principle2Desc'), color: 'from-blue-500 to-cyan-600' },
        { icon: HandHeart, title: t('accessibility.principle3Title'), desc: t('accessibility.principle3Desc'), color: 'from-emerald-500 to-green-600' },
        { icon: Sparkles, title: t('accessibility.principle4Title'), desc: t('accessibility.principle4Desc'), color: 'from-orange-500 to-amber-600' },
    ];

    const programs = [
        { icon: AccessIcon, title: t('accessibility.program1Title'), desc: t('accessibility.program1Desc'), color: 'bg-purple-500/20 text-purple-300' },
        { icon: BookOpen, title: t('accessibility.program2Title'), desc: t('accessibility.program2Desc'), color: 'bg-blue-500/20 text-blue-300' },
        { icon: Users, title: t('accessibility.program3Title'), desc: t('accessibility.program3Desc'), color: 'bg-emerald-500/20 text-emerald-300' },
        { icon: Star, title: t('accessibility.program4Title'), desc: t('accessibility.program4Desc'), color: 'bg-orange-500/20 text-orange-300' },
    ];

    const resources = [
        { icon: FileText, title: t('accessibility.resource1Title'), desc: t('accessibility.resource1Desc') },
        { icon: Sparkles, title: t('accessibility.resource2Title'), desc: t('accessibility.resource2Desc') },
        { icon: MessageCircle, title: t('accessibility.resource3Title'), desc: t('accessibility.resource3Desc') },
        { icon: Shield, title: t('accessibility.resource4Title'), desc: t('accessibility.resource4Desc') },
    ];

    const stories = [
        { icon: Ear, title: t('accessibility.story1Title'), desc: t('accessibility.story1Desc') },
        { icon: AccessIcon, title: t('accessibility.story2Title'), desc: t('accessibility.story2Desc') },
        { icon: Users, title: t('accessibility.story3Title'), desc: t('accessibility.story3Desc') },
    ];

    const disabilityTypes = [
        { icon: Eye, label: isAr ? 'الإعاقة البصرية' : 'Visual Impairment', count: '253M+' },
        { icon: Ear, label: isAr ? 'الإعاقة السمعية' : 'Hearing Impairment', count: '466M+' },
        { icon: Brain, label: isAr ? 'الإعاقة الذهنية' : 'Intellectual Disability', count: '200M+' },
        { icon: AccessIcon, label: isAr ? 'الإعاقة الحركية' : 'Physical Disability', count: '190M+' },
    ];

    return (
        <div className="min-h-screen pt-20">
            {/* Hero Section */}
            <section className="relative py-24 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img src="/images/accessibility.jpg" alt="Inclusive Scouting" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/95 to-slate-950/70" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-green-900/40 via-transparent to-transparent" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full text-green-300 text-sm font-medium mb-6">
                            <AccessIcon size={16} />
                            <span>{t('accessibility.subtitle')}</span>
                        </div>

                        <h1 className={`text-5xl sm:text-6xl font-bold text-white mb-6 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {t('accessibility.heroTitle')}
                        </h1>
                        <p className="text-xl text-gray-300 leading-relaxed mb-8">
                            {t('accessibility.heroSubtitle')}
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Link
                                to="/treehouse"
                                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-2xl hover:from-green-500 hover:to-emerald-500 transition-all duration-300 shadow-xl shadow-green-500/25"
                            >
                                {t('accessibility.joinMovement')}
                                <ArrowRight size={20} />
                            </Link>
                            <a
                                href="#resources"
                                className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 border border-white/20 text-white font-semibold rounded-2xl hover:bg-white/10 transition-all duration-300"
                            >
                                {t('accessibility.resourcesTitle')}
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats - Global Disability Numbers */}
            <section className="py-12 bg-slate-900/80 border-y border-white/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {disabilityTypes.map((type, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="p-5 rounded-2xl bg-white/5 border border-white/10 text-center hover:border-green-500/30 transition-colors"
                            >
                                <type.icon className="mx-auto text-green-400 mb-3" size={28} />
                                <div className="text-xl font-bold text-white">{type.count}</div>
                                <div className="text-gray-400 text-sm mt-1">{type.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section className="py-24 bg-slate-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: isAr ? 50 : -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <AccessIcon className="text-green-400 mb-6" size={48} />
                            <h2 className={`text-4xl font-bold text-white mb-6 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                {t('accessibility.introTitle')}
                            </h2>
                            <p className="text-lg text-gray-300 leading-relaxed">
                                {t('accessibility.introText')}
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: isAr ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            className="relative"
                        >
                            <div className="rounded-3xl overflow-hidden shadow-2xl shadow-green-500/10 border border-green-500/20">
                                <img
                                    src="/images/accessibility.jpg"
                                    alt="Inclusive Scouting"
                                    className="w-full aspect-[4/3] object-cover"
                                />
                            </div>
                            {/* Floating Badge */}
                            <div className="absolute -bottom-4 -start-4 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl shadow-xl shadow-green-500/30">
                                <span className="text-white font-bold">{isAr ? 'الكل مرحب به' : 'Everyone Welcome'}</span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Core Principles */}
            <section className="py-24 bg-slate-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className={`text-4xl font-bold text-white mb-4 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {t('accessibility.principlesTitle')}
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {principles.map((principle, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.15, duration: 0.5 }}
                                className="group p-8 rounded-3xl bg-gradient-to-b from-white/[0.08] to-transparent border border-white/10 hover:border-green-500/30 transition-all duration-500 hover:-translate-y-2"
                            >
                                <div className={`w-16 h-16 mb-6 bg-gradient-to-br ${principle.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                    <principle.icon className="text-white" size={28} />
                                </div>
                                <h3 className={`text-xl font-semibold text-white mb-3 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                    {principle.title}
                                </h3>
                                <p className="text-gray-400 leading-relaxed">
                                    {principle.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Programs & Initiatives */}
            <section className="py-24 bg-slate-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <BookOpen className="mx-auto text-blue-400 mb-4" size={40} />
                        <h2 className={`text-4xl font-bold text-white mb-4 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {t('accessibility.programsTitle')}
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {programs.map((program, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: idx % 2 === 0 ? (isAr ? 50 : -50) : (isAr ? -50 : 50) }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.15 }}
                                className="group p-8 rounded-3xl bg-gradient-to-b from-white/[0.08] to-transparent border border-white/10 hover:border-blue-500/30 transition-all duration-500 flex gap-6"
                            >
                                <div className={`w-16 h-16 flex-shrink-0 rounded-2xl flex items-center justify-center ${program.color}`}>
                                    <program.icon size={28} />
                                </div>
                                <div>
                                    <h3 className={`text-xl font-semibold text-white mb-3 group-hover:text-blue-300 transition-colors ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                        {program.title}
                                    </h3>
                                    <p className="text-gray-400 leading-relaxed">
                                        {program.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Resources & Guides */}
            <section id="resources" className="py-24 bg-slate-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <FileText className="mx-auto text-purple-400 mb-4" size={40} />
                        <h2 className={`text-4xl font-bold text-white mb-4 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {t('accessibility.resourcesTitle')}
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {resources.map((resource, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition-all duration-300 cursor-pointer hover:-translate-y-1"
                            >
                                <div className="w-14 h-14 mb-5 bg-purple-500/10 rounded-2xl flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
                                    <resource.icon className="text-purple-400" size={28} />
                                </div>
                                <h3 className={`text-lg font-semibold text-white mb-2 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                    {resource.title}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {resource.desc}
                                </p>
                                <div className="mt-4 inline-flex items-center gap-1 text-purple-400 text-sm font-medium">
                                    {t('common.learnMore')}
                                    <ArrowRight size={14} />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Inspiring Stories */}
            <section className="py-24 bg-slate-950 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 start-0 w-96 h-96 bg-yellow-500 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 end-0 w-96 h-96 bg-pink-500 rounded-full blur-3xl" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <Star className="mx-auto text-yellow-400 mb-4" size={40} />
                        <h2 className={`text-4xl font-bold text-white mb-4 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {t('accessibility.storiesTitle')}
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {stories.map((story, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.15 }}
                                className="group p-8 rounded-3xl bg-gradient-to-b from-white/[0.08] to-transparent border border-white/10 hover:border-yellow-500/30 transition-all duration-500 hover:-translate-y-2"
                            >
                                <div className="w-16 h-16 mb-6 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                    <story.icon className="text-white" size={28} />
                                </div>
                                <h3 className={`text-xl font-semibold text-white mb-3 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                    {story.title}
                                </h3>
                                <p className="text-gray-400 leading-relaxed">
                                    {story.desc}
                                </p>
                                <button className="mt-6 inline-flex items-center gap-2 text-yellow-400 hover:text-yellow-300 font-medium transition-colors text-sm">
                                    {t('common.readMore')} →
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center p-12 rounded-3xl bg-gradient-to-br from-green-900/20 via-emerald-900/10 to-teal-900/20 border border-green-500/20"
                    >
                        <Send className="mx-auto text-green-400 mb-6" size={48} />
                        <h2 className={`text-3xl font-bold text-white mb-4 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {t('accessibility.contactTitle')}
                        </h2>
                        <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
                            {t('accessibility.contactText')}
                        </p>

                        <div className="flex flex-wrap justify-center gap-4">
                            <button className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-2xl hover:from-green-500 hover:to-emerald-500 transition-all duration-300 shadow-xl shadow-green-500/25">
                                {t('accessibility.contactButton')}
                                <Send size={20} />
                            </button>
                            <button className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 border border-white/20 text-white font-semibold rounded-2xl hover:bg-white/10 transition-all duration-300">
                                {t('accessibility.reportBarrier')}
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Accessibility Features Grid */}
            <section className="py-16 bg-slate-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h3 className={`text-2xl font-bold text-white mb-8 text-center ${isAr ? 'font-cairo' : 'font-inter'}`}>
                        {isAr ? 'ميزات الموقع للمستخدمين ذوي الهمم' : 'Website Accessibility Features'}
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {[
                            { label: isAr ? 'دعم RTL/LTR' : 'RTL/LTR Support', icon: '🌐' },
                            { label: isAr ? 'تباين عالي' : 'High Contrast', icon: '🎨' },
                            { label: isAr ? 'خط قابل للتكبير' : 'Scalable Text', icon: '🔤' },
                            { label: isAr ? 'تنقل بلوحة المفاتيح' : 'Keyboard Nav', icon: '⌨️' },
                            { label: isAr ? 'قارئ الشاشة' : 'Screen Reader', icon: '🔊' },
                            { label: isAr ? 'ألوان متوافقة' : 'Accessible Colors', icon: '🌈' },
                        ].map((feature, idx) => (
                            <div key={idx} className="p-4 rounded-xl bg-white/5 border border-white/10 text-center hover:border-green-500/30 transition-colors">
                                <span className="text-2xl block mb-2">{feature.icon}</span>
                                <span className="text-gray-300 text-xs">{feature.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Accessibility;

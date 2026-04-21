import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Award, History, Target, CheckCircle, Clock, MapPin, HelpCircle, ChevronDown, ChevronUp, Star, Shield, Users, BookOpen } from 'lucide-react';

const WoodBadge = () => {
    const { t, i18n } = useTranslation();
    const isAr = i18n.language === 'ar';
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const requirements = t('woodBadge.requirements', { returnObjects: true }) as string[];
    const objectives = t('woodBadge.objectives', { returnObjects: true }) as string[];

    const faqs = [
        { q: t('woodBadge.faq1Q'), a: t('woodBadge.faq1A') },
        { q: t('woodBadge.faq2Q'), a: t('woodBadge.faq2A') },
        { q: t('woodBadge.faq3Q'), a: t('woodBadge.faq3A') },
        { q: t('woodBadge.faq4Q'), a: t('woodBadge.faq4A') },
    ];

    return (
        <div className="min-h-screen pt-20">
            {/* Hero Section */}
            <section className="relative py-24 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img src="/images/wood-badge.jpg" alt="Wood Badge" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/95 to-slate-950/80" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-900/30 via-transparent to-transparent" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-300 text-sm font-medium mb-6">
                            <Award size={16} />
                            <span>{t('woodBadge.subtitle')}</span>
                        </div>

                        <h1 className={`text-5xl sm:text-6xl font-bold text-white mb-6 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {t('woodBadge.heroTitle')}
                        </h1>
                        <p className="text-xl text-gray-300 leading-relaxed">
                            {t('woodBadge.heroSubtitle')}
                        </p>
                    </motion.div>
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
                            <h2 className={`text-4xl font-bold text-white mb-6 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                {t('woodBadge.introTitle')}
                            </h2>
                            <p className="text-lg text-gray-300 leading-relaxed mb-6">
                                {t('woodBadge.introText')}
                            </p>

                            <div className="p-6 rounded-2xl bg-amber-500/10 border border-amber-500/20">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <Award className="text-amber-400" size={24} />
                                    </div>
                                    <div>
                                        <h3 className={`text-amber-300 font-semibold mb-2 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                            {t('woodBadge.beadsTitle')}
                                        </h3>
                                        <p className="text-gray-300 text-sm leading-relaxed">
                                            {t('woodBadge.beadsText')}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: isAr ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            className="relative"
                        >
                            <div className="rounded-3xl overflow-hidden shadow-2xl shadow-amber-500/10 border border-amber-500/20">
                                <img
                                    src="/images/wood-badge.jpg"
                                    alt="Wood Badge Training"
                                    className="w-full aspect-[4/3] object-cover"
                                />
                            </div>
                            {/* Decorative Beads */}
                            <div className="absolute -bottom-6 -start-6 w-24 h-24 bg-gradient-to-br from-amber-600 to-amber-800 rounded-full flex items-center justify-center shadow-xl shadow-amber-500/30 border-4 border-slate-950">
                                <span className="text-3xl">🪵</span>
                            </div>
                            <div className="absolute -top-6 -end-6 w-20 h-20 bg-gradient-to-br from-amber-600 to-amber-800 rounded-full flex items-center justify-center shadow-xl shadow-amber-500/30 border-4 border-slate-950">
                                <span className="text-2xl">🪵</span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* History Timeline */}
            <section className="py-24 bg-slate-900/50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <History className="mx-auto text-amber-400 mb-4" size={40} />
                        <h2 className={`text-4xl font-bold text-white ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {t('woodBadge.historyTitle')}
                        </h2>
                    </motion.div>

                    <div className="relative">
                        {/* Timeline Line */}
                        <div className="absolute start-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber-500 via-amber-500/50 to-transparent hidden md:block" />

                        <div className="space-y-12">
                            <motion.div
                                initial={{ opacity: 0, x: isAr ? 50 : -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="md:grid md:grid-cols-2 md:gap-8 items-center"
                            >
                                <div className={`${isAr ? 'md:text-start' : 'md:text-end'} mb-4 md:mb-0`}>
                                    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 inline-block">
                                        <span className="text-amber-400 font-bold text-2xl">1919</span>
                                        <p className="text-gray-300 mt-2 leading-relaxed">
                                            {t('woodBadge.historyText1')}
                                        </p>
                                    </div>
                                </div>
                                <div className="hidden md:flex justify-center">
                                    <div className="w-4 h-4 bg-amber-500 rounded-full ring-4 ring-slate-900/50" />
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: isAr ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="md:grid md:grid-cols-2 md:gap-8 items-center"
                            >
                                <div className="hidden md:flex justify-center order-1">
                                    <div className="w-4 h-4 bg-amber-500 rounded-full ring-4 ring-slate-900/50" />
                                </div>
                                <div className={`${isAr ? 'md:text-end' : 'md:text-start'} order-2`}>
                                    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 inline-block">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="text-3xl">🪵🪵</span>
                                            <span className="text-amber-400 font-bold">Wood Badge Beads</span>
                                        </div>
                                        <p className="text-gray-300 leading-relaxed">
                                            {t('woodBadge.historyText2')}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Program Structure */}
            <section className="py-24 bg-slate-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <Target className="mx-auto text-purple-400 mb-4" size={40} />
                        <h2 className={`text-4xl font-bold text-white mb-4 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {t('woodBadge.structureTitle')}
                        </h2>
                        <p className="text-xl text-gray-400">
                            {t('woodBadge.structureIntro')}
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Part 1 */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="p-8 rounded-3xl bg-gradient-to-br from-purple-900/20 to-violet-900/10 border border-purple-500/20"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-14 h-14 bg-purple-500/20 rounded-2xl flex items-center justify-center">
                                    <Users className="text-purple-400" size={28} />
                                </div>
                                <div>
                                    <span className="text-purple-400 text-sm font-medium">Part 1</span>
                                    <h3 className={`text-2xl font-bold text-white ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                        {t('woodBadge.part1Title')}
                                    </h3>
                                </div>
                            </div>
                            <p className="text-gray-300 leading-relaxed mb-6">
                                {t('woodBadge.part1Desc')}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {[isAr ? 'ورش عمل' : 'Workshops', isAr ? 'محاضرات' : 'Lectures', isAr ? 'أنشطة جماعية' : 'Team Activities', isAr ? 'مهام ميدانية' : 'Field Exercises'].map((tag, i) => (
                                    <span key={i} className="px-3 py-1 bg-purple-500/10 text-purple-300 rounded-lg text-sm">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </motion.div>

                        {/* Part 2 */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.15 }}
                            className="p-8 rounded-3xl bg-gradient-to-br from-amber-900/20 to-orange-900/10 border border-amber-500/20"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-14 h-14 bg-amber-500/20 rounded-2xl flex items-center justify-center">
                                    <BookOpen className="text-amber-400" size={28} />
                                </div>
                                <div>
                                    <span className="text-amber-400 text-sm font-medium">Part 2</span>
                                    <h3 className={`text-2xl font-bold text-white ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                        {t('woodBadge.part2Title')}
                                    </h3>
                                </div>
                            </div>
                            <p className="text-gray-300 leading-relaxed mb-6">
                                {t('woodBadge.part2Desc')}
                            </p>
                            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                                <p className="text-amber-200 text-sm">
                                    💡 {isAr ? 'التذكرة تمثل الالتزام بتطبيق ما تعلمته لتحسين برنامجك أو وحدتك.' : 'The ticket represents your commitment to apply what you learned to improve your program or unit.'}
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Requirements & Objectives */}
            <section className="py-24 bg-slate-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Requirements */}
                        <motion.div
                            initial={{ opacity: 0, x: isAr ? 50 : -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <Shield className="text-red-400 mb-6" size={36} />
                            <h2 className={`text-3xl font-bold text-white mb-8 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                {t('woodBadge.requirementsTitle')}
                            </h2>
                            <div className="space-y-4">
                                {requirements.map((req, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-red-500/30 transition-colors"
                                    >
                                        <CheckCircle className="text-red-400 mt-0.5 flex-shrink-0" size={20} />
                                        <span className="text-gray-300">{req}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Objectives */}
                        <motion.div
                            initial={{ opacity: 0, x: isAr ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <Target className="text-purple-400 mb-6" size={36} />
                            <h2 className={`text-3xl font-bold text-white mb-8 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                {t('woodBadge.objectivesTitle')}
                            </h2>
                            <div className="space-y-4">
                                {objectives.map((obj, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition-colors"
                                    >
                                        <Star className="text-purple-400 mt-0.5 flex-shrink-0" size={20} />
                                        <span className="text-gray-300">{obj}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Gilwell Park */}
            <section className="py-24 bg-slate-950 relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/20 rounded-full blur-3xl" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: isAr ? 50 : -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <MapPin className="text-green-400 mb-6" size={40} />
                            <h2 className={`text-4xl font-bold text-white mb-6 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                {t('woodBadge.gilwellTitle')}
                            </h2>
                            <p className="text-lg text-gray-300 leading-relaxed mb-8">
                                {t('woodBadge.gilwellText')}
                            </p>

                            <div className="flex items-center gap-4 p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                                <Clock className="text-green-400" size={24} />
                                <div>
                                    <p className="text-green-300 font-medium">{isAr ? 'منذ عام 1919' : 'Since 1919'}</p>
                                    <p className="text-gray-400 text-sm">{isAr ? 'أكثر من 100 عام من التميز في التدريب' : 'Over 100 years of training excellence'}</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="rounded-3xl overflow-hidden shadow-2xl shadow-green-500/10 border border-green-500/20"
                        >
                            <img
                                src="/images/scout-hero.jpg"
                                alt="Gilwell Park"
                                className="w-full aspect-video object-cover"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Certificate Section */}
            <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="p-12 rounded-3xl bg-gradient-to-br from-amber-900/20 via-yellow-900/10 to-orange-900/20 border border-amber-500/20"
                    >
                        <Award className="mx-auto text-amber-400 mb-6" size={48} />
                        <h2 className={`text-3xl font-bold text-white mb-6 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {t('woodBadge.certificateTitle')}
                        </h2>
                        <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-2xl mx-auto">
                            {t('woodBadge.certificateText')}
                        </p>

                        <div className="flex flex-wrap justify-center gap-6">
                            {[
                                { icon: '🪵', label: isAr ? 'خرز شارة الخشب' : 'Wood Badge Beads' },
                                { icon: '🧣', label: isAr ? 'شاح جيلويل' : 'Gilwell Neckerchief' },
                                { icon: '🎩', label: isAr ? 'قبعة جيلويل' : 'Gilwell Hat' },
                                { icon: '📜', label: isAr ? 'شهادة معتمدة' : 'Accredited Certificate' },
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-3 px-5 py-3 bg-white/5 rounded-xl border border-white/10">
                                    <span className="text-2xl">{item.icon}</span>
                                    <span className="text-gray-300 text-sm">{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-24 bg-slate-950">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <HelpCircle className="mx-auto text-purple-400 mb-4" size={40} />
                        <h2 className={`text-4xl font-bold text-white ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {t('woodBadge.faqTitle')}
                        </h2>
                    </motion.div>

                    <div className="space-y-4">
                        {faqs.map((faq, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-purple-500/30 transition-colors"
                            >
                                <button
                                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                                    className="w-full flex items-center justify-between p-6 text-start"
                                >
                                    <span className={`text-white font-medium pr-4 ${isAr ? 'font-cairo' : 'font-inter'}`}>{faq.q}</span>
                                    {openFaq === idx ? (
                                        <ChevronUp className="text-purple-400 flex-shrink-0" size={20} />
                                    ) : (
                                        <ChevronDown className="text-gray-400 flex-shrink-0" size={20} />
                                    )}
                                </button>

                                {openFaq === idx && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="px-6 pb-6"
                                    >
                                        <p className="text-gray-400 leading-relaxed">{faq.a}</p>
                                    </motion.div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <Award className="mx-auto text-amber-400 mb-6" size={48} />
                        <h2 className={`text-4xl font-bold text-white mb-6 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {isAr ? 'هل أنت مستعد لرحلة التحول؟' : 'Ready for Your Transformation?'}
                        </h2>
                        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                            {isAr ? 'انضم إلى آلاف القادة الذين غيروا حياتهم من خلال شارة الخشب' : 'Join thousands of leaders who transformed their lives through Wood Badge'}
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <button className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white font-semibold rounded-2xl hover:from-amber-500 hover:to-orange-500 transition-all duration-300 shadow-xl shadow-amber-500/25">
                                {t('woodBadge.applyButton')}
                                <Award size={20} />
                            </button>
                            <button className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 border border-white/20 text-white font-semibold rounded-2xl hover:bg-white/10 transition-all duration-300">
                                {t('woodBadge.contactUs')}
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default WoodBadge;

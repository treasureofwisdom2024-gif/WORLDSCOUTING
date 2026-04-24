import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Globe, Award, Heart, Target, Handshake, TreePine, BookOpen, Star, Accessibility, ExternalLink } from 'lucide-react';

const Home = () => {
    const { t, i18n } = useTranslation();
    const isAr = i18n.language === 'ar';

    const stats = [
        { icon: Users, value: '57+', label: t('home.statsMembers') },
        { icon: Globe, value: '173', label: t('home.statsCountries') },
        { icon: Award, value: '117', label: t('home.statsYears') },
        { icon: Heart, value: '50M+', label: t('home.statsVolunteers') },
    ];

    const features = [
        { icon: Target, title: t('home.feature1Title'), desc: t('home.feature1Desc'), color: 'from-purple-500 to-violet-600' },
        { icon: Handshake, title: t('home.feature2Title'), desc: t('home.feature2Desc'), color: 'from-blue-500 to-cyan-600' },
        { icon: Heart, title: t('home.feature3Title'), desc: t('home.feature3Desc'), color: 'from-emerald-500 to-green-600' },
        { icon: TreePine, title: t('home.feature4Title'), desc: t('home.feature4Desc'), color: 'from-orange-500 to-amber-600' },
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center overflow-hidden">
                {/* Background */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="/images/scout-hero.jpg"
                        alt="Scouts Together"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/60" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-900/30 via-transparent to-transparent" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-300 text-sm font-medium mb-8"
                        >
                            <Star size={16} />
                            <span>{t('home.heroSubtitle')}</span>
                        </motion.div>

                        <h1 className={`text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {t('home.heroTitle')}
                        </h1>

                        <p className="text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl">
                            {t('home.heroDescription')}
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Link
                                to="/accessibility"
                                className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-violet-600 text-white font-semibold rounded-2xl hover:from-purple-500 hover:to-violet-500 transition-all duration-300 shadow-xl shadow-purple-500/25 hover:shadow-purple-500/40 hover:-translate-y-0.5"
                            >
                                {t('home.ctaButton')}
                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link
                                to="/newsroom"
                                className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 border border-white/20 text-white font-semibold rounded-2xl hover:bg-white/10 transition-all duration-300"
                            >
                                {t('home.learnMore')}
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 bg-slate-900/50 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/10 via-transparent to-transparent" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1, duration: 0.5 }}
                                className="text-center p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
                            >
                                <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-purple-500/20 to-violet-500/20 rounded-2xl flex items-center justify-center">
                                    <stat.icon className="text-purple-400" size={28} />
                                </div>
                                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                                <div className="text-gray-400 text-sm">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-slate-950 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className={`text-4xl sm:text-5xl font-bold text-white mb-4 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {t('home.sectionTitle')}
                        </h2>
                        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                            {t('home.sectionSubtitle')}
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.15, duration: 0.5 }}
                                className="group p-8 rounded-3xl bg-gradient-to-b from-white/[0.05] to-transparent border border-white/10 hover:border-purple-500/30 transition-all duration-500 hover:-translate-y-2"
                            >
                                <div className={`w-16 h-16 mb-6 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                    <feature.icon className="text-white" size={28} />
                                </div>
                                <h3 className={`text-xl font-semibold text-white mb-3 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                    {feature.title}
                                </h3>
                                <p className="text-gray-400 leading-relaxed">
                                    {feature.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission & Vision Section */}
            <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-950 relative overflow-hidden">
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <motion.div
                            initial={{ opacity: 0, x: isAr ? 50 : -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm"
                        >
                            <div className="w-14 h-14 mb-6 bg-gradient-to-br from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center">
                                <Target className="text-white" size={28} />
                            </div>
                            <h3 className={`text-2xl font-bold text-white mb-4 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                {t('home.missionTitle')}
                            </h3>
                            <p className="text-gray-300 leading-relaxed text-lg">
                                {t('home.missionText')}
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: isAr ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm"
                        >
                            <div className="w-14 h-14 mb-6 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center">
                                <Star className="text-white" size={28} />
                            </div>
                            <h3 className={`text-2xl font-bold text-white mb-4 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                {t('home.visionTitle')}
                            </h3>
                            <p className="text-gray-300 leading-relaxed text-lg">
                                {t('home.visionText')}
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Inclusive Scout Groups Showcase */}
            <section className="py-24 bg-slate-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <Users className="mx-auto text-green-400 mb-4" size={40} />
                        <h2 className={`text-4xl sm:text-5xl font-bold text-white mb-4 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {isAr ? 'عالم الكشافة الشامل' : 'Inclusive Scouting World'}
                        </h2>
                        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                            {isAr 
                                ? 'نؤمن بأن الحركة الكشفية تسع الجميع. مجموعاتنا الرائدة تدمج ذوي الهمم في بيئة تفاعلية وآمنة.' 
                                : 'We believe scouting is for everyone. Our leading groups integrate people of determination in an interactive and safe environment.'}
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            {
                                id: 'al-fahoud',
                                name: isAr ? 'مجموعة الفهود الكشفية' : 'Al-Fahoud Scouting Group',
                                image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&q=80',
                                color: 'from-green-500 to-emerald-600',
                                desc: isAr 
                                    ? 'المجموعة الرائدة في دمج المكفوفين وضعاف البصر في الأنشطة الميدانية والمغامرات الكشفية.'
                                    : 'Leading group in integrating the blind and visually impaired in field activities and scouting adventures.'
                            },
                            {
                                id: 'al-salam',
                                name: isAr ? 'مجموعة السلام الكشفية' : 'Al-Salam Scouting Group',
                                image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80',
                                color: 'from-blue-500 to-cyan-600',
                                desc: isAr 
                                    ? 'مجموعة متخصصة في دمج الصم وضعاف السمع باستخدام لغة الإشارة والتقنيات الحديثة.'
                                    : 'Specialized group in integrating the deaf and hard of hearing using sign language and modern technology.'
                            }
                        ].map((group, idx) => (
                            <motion.div
                                key={group.id}
                                initial={{ opacity: 0, x: idx === 0 ? (isAr ? 50 : -50) : (isAr ? -50 : 50) }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="group relative rounded-[3rem] overflow-hidden border border-white/5 bg-slate-900/50 hover:border-green-500/30 transition-all duration-500"
                            >
                                <div className="aspect-[16/9] relative overflow-hidden">
                                    <img 
                                        src={group.image} 
                                        alt={group.name} 
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                                </div>
                                
                                <div className="p-10 relative -mt-32 bg-gradient-to-b from-transparent via-slate-900 to-slate-900">
                                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${group.color} flex items-center justify-center shadow-2xl mb-6 group-hover:scale-110 transition-transform`}>
                                        <Users className="text-white" size={32} />
                                    </div>
                                    <h3 className={`text-3xl font-black text-white mb-4 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                        {group.name}
                                    </h3>
                                    <p className="text-slate-400 mb-8 text-lg leading-relaxed line-clamp-3">
                                        {group.desc}
                                    </p>
                                    <Link 
                                        to={`/accessibility`}
                                        className="inline-flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 text-white font-black rounded-2xl hover:bg-white/10 transition-all group/btn"
                                    >
                                        {isAr ? 'دخول الصفحة الخاصة' : 'Enter Private Page'}
                                        <ArrowRight size={20} className="group-hover/btn:translate-x-2 transition-transform rtl:rotate-180" />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>


            {/* Scout Promise Section */}
            <section className="py-24 bg-slate-950 relative">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="p-12 rounded-3xl bg-gradient-to-br from-purple-900/30 to-violet-900/30 border border-purple-500/20 backdrop-blur-sm"
                    >
                        <BookOpen className="mx-auto text-purple-400 mb-6" size={48} />
                        <h3 className={`text-3xl font-bold text-white mb-6 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {t('home.promiseTitle')}
                        </h3>
                        <p className="text-xl text-gray-200 italic leading-relaxed max-w-2xl mx-auto">
                            "{t('home.promiseText')}"
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* SDG Section */}
            <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className={`text-4xl font-bold text-white mb-4 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {t('home.sdgTitle')}
                        </h2>
                        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                            {t('home.sdgDesc')}
                        </p>
                    </motion.div>

                    {/* SDG Icons Grid */}
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map((sdg) => (
                            <motion.div
                                key={sdg}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: sdg * 0.03 }}
                                className="aspect-square rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center text-white font-bold text-lg hover:scale-105 transition-transform cursor-pointer"
                                style={{ backgroundColor: `hsl(${sdg * 21}, 70%, 45%)` }}
                            >
                                {sdg}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-slate-900 relative overflow-hidden">
                <div className="absolute inset-0">
                    <img src="/images/training.jpg" alt="Join Scouting" className="w-full h-full object-cover opacity-20" />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-900" />
                </div>
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className={`text-4xl sm:text-5xl font-bold text-white mb-6 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {isAr ? 'كن جزءاً من التغيير' : 'Be Part of the Change'}
                        </h2>
                        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                            {isAr ? 'انضم إلى ملايين الكشافة حول العالم وابدأ رحلتك في صنع الفرق' : 'Join millions of Scouts worldwide and start your journey of making a difference'}
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link
                                to="/treehouse"
                                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-violet-600 text-white font-semibold rounded-2xl hover:from-purple-500 hover:to-violet-500 transition-all duration-300 shadow-xl shadow-purple-500/25"
                            >
                                {t('treehouse.getStarted')}
                                <ArrowRight size={20} />
                            </Link>
                            <Link
                                to="/wood-badge"
                                className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 border border-white/20 text-white font-semibold rounded-2xl hover:bg-white/10 transition-all duration-300"
                            >
                                {t('woodBadge.title')}
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
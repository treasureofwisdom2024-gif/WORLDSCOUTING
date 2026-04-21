import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Clock, Star, BookOpen, Users, Award, CheckCircle, Lock, ChevronRight, Video, FileText, Headphones, UserPlus, Briefcase, GraduationCap } from 'lucide-react';
import { useSanityData } from '../hooks/useSanity';

const Treehouse = () => {
    const { t, i18n } = useTranslation();
    const isAr = i18n.language === 'ar';
    const [activeCategory, setActiveCategory] = useState('all');
    const [selectedCourse, setSelectedCourse] = useState<number | string | null>(null);

    // Fetch courses from Sanity
    const { data: sanityCourses, loading } = useSanityData<any[]>(`
        *[_type == "course"] {
            "id": _id,
            "title": select($lang == "ar" => titleAr, titleEn),
            "description": select($lang == "ar" => descriptionAr, descriptionEn),
            duration,
            level,
            category,
            "image": image.asset->url
        }
    `, { lang: i18n.language });

    const staticCourses = t('treehouse.featuredCourses', { returnObjects: true }) as Array<{
        id: number | string;
        title: string;
        description: string;
        duration: string;
        level: string;
        category: string;
        image: string;
    }>;

    const courses = useMemo(() => {
        if (sanityCourses && sanityCourses.length > 0) {
            return sanityCourses;
        }
        return staticCourses;
    }, [sanityCourses, staticCourses]);

    const categories = Object.entries(t('treehouse.courseCategories', { returnObjects: true }) as Record<string, string>);

    const filteredCourses = courses.filter(course =>
        activeCategory === 'all' || course.category === activeCategory
    );

    const getLevelColor = (level: string) => {
        const colors: Record<string, string> = {
            Beginner: 'bg-emerald-500/20 text-emerald-300',
            مبتدئ: 'bg-emerald-500/20 text-emerald-300',
            Intermediate: 'bg-yellow-500/20 text-yellow-300',
            متوسط: 'bg-yellow-500/20 text-yellow-300',
            Advanced: 'bg-red-500/20 text-red-300',
            متقدم: 'bg-red-500/20 text-red-300',
        };
        return colors[level] || 'bg-gray-500/20 text-gray-300';
    };

    return (
        <div className="min-h-screen pt-20">
            {/* Hero Section with Video */}
            <section className="relative py-24 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img src="/images/treehouse.jpg" alt="Treehouse Learning" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/95 to-slate-970/80" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/30 via-transparent to-transparent" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: isAr ? 50 : -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-300 text-sm font-medium mb-6">
                                <BookOpen size={16} />
                                <span>{t('treehouse.learningZone')}</span>
                            </div>

                            <h1 className={`text-5xl sm:text-6xl font-bold text-white mb-6 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                {t('treehouse.title')}
                            </h1>

                            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                                {t('treehouse.welcomeDesc')}
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <button className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-violet-600 text-white font-semibold rounded-2xl hover:from-purple-500 hover:to-violet-500 transition-all duration-300 shadow-xl shadow-purple-500/25">
                                    <Play size={20} />
                                    {t('treehouse.getStarted')}
                                </button>
                                <a
                                    href="https://learn.scout.org"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 border border-white/20 text-white font-semibold rounded-2xl hover:bg-white/10 transition-all duration-300"
                                >
                                    {t('treehouse.learningZone')}
                                    <ChevronRight size={20} />
                                </a>
                            </div>
                        </motion.div>

                        {/* Video Preview */}
                        <motion.div
                            initial={{ opacity: 0, x: isAr ? -50 : 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3, duration: 0.8 }}
                            className="relative"
                        >
                            <div className="rounded-3xl overflow-hidden shadow-2xl shadow-purple-500/20 border border-white/10">
                                <video
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    className="w-full aspect-video object-cover"
                                    poster="/images/treehouse.jpg"
                                >
                                    <source src="/videos/scout-adventure.mp4" type="video/mp4" />
                                </video>
                                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                                    <button className="w-20 h-20 bg-purple-500/90 hover:bg-purple-500 rounded-full flex items-center justify-center text-white shadow-xl shadow-purple-500/50 transition-transform hover:scale-110">
                                        <Play size={36} className={isAr ? 'ms-1' : 'me-1'} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="py-8 bg-slate-900/80 border-y border-white/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { icon: BookOpen, value: '50+', label: t('treehouse.courses') },
                            { icon: Users, value: '10K+', label: t('treehouse.community') },
                            { icon: Award, value: '100+', label: t('treehouse.certificates') },
                            { icon: Video, value: '200+', label: isAr ? 'فيديو' : 'Videos' },
                        ].map((stat, idx) => (
                            <div key={idx} className="text-center">
                                <stat.icon className="mx-auto text-purple-400 mb-2" size={24} />
                                <div className="text-2xl font-bold text-white">{stat.value}</div>
                                <div className="text-gray-400 text-sm">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Course Categories */}
            <section className="py-8 bg-slate-950 sticky top-20 z-30 backdrop-blur-xl border-b border-white/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap gap-2">
                        {categories.map(([key, value]) => (
                            <button
                                key={key}
                                onClick={() => setActiveCategory(key)}
                                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${activeCategory === key
                                        ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/25'
                                        : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                                    }`}
                            >
                                {value}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Courses Grid */}
            <section className="py-16 bg-slate-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeCategory}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                        >
                            {filteredCourses.map((course, idx) => (
                                <motion.div
                                    key={course.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                                    className="group rounded-3xl bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/10 overflow-hidden hover:border-purple-500/30 transition-all duration-500 hover:-translate-y-2 cursor-pointer"
                                    onClick={() => setSelectedCourse(selectedCourse === course.id ? null : course.id)}
                                >
                                    {/* Course Image */}
                                    <div className="relative h-48 overflow-hidden">
                                        <img
                                            src={course.image}
                                            alt={course.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                                        <div className="absolute top-4 end-4">
                                            <span className={`px-3 py-1 rounded-lg text-xs font-medium ${getLevelColor(course.level)}`}>
                                                {course.level}
                                            </span>
                                        </div>
                                        <div className="absolute bottom-4 start-4">
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/50 backdrop-blur-sm rounded-lg text-white text-sm">
                                                <Clock size={14} />
                                                {course.duration}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Course Info */}
                                    <div className="p-6">
                                        <h3 className={`text-xl font-semibold text-white mb-3 group-hover:text-purple-300 transition-colors ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                            {course.title}
                                        </h3>
                                        <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-2">
                                            {course.description}
                                        </p>

                                        <div className="flex items-center justify-between">
                                            <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-purple-500/20 text-purple-300 rounded-xl text-sm font-medium hover:bg-purple-500/30 transition-colors">
                                                {t('treehouse.enroll')}
                                                <ChevronRight size={16} />
                                            </button>
                                            <div className="flex items-center gap-1 text-yellow-400">
                                                <Star size={16} fill="currentColor" />
                                                <span className="text-sm">4.8</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Expanded Details */}
                                    <AnimatePresence>
                                        {selectedCourse === course.id && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3 }}
                                                className="border-t border-white/10 px-6 pb-6"
                                            >
                                                <div className="pt-4 space-y-3">
                                                    <h4 className={`text-white font-medium ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                                        {isAr ? 'ما ستتعلمه:' : "What you'll learn:"}
                                                    </h4>
                                                    {[isAr ? 'المفهوم الأساسي' : 'Core Concepts', isAr ? 'التطبيق العملي' : 'Practical Application', isAr ? 'تقييم المهارات' : 'Skills Assessment'].map((concept, i) => (
                                                        <div key={i} className="flex items-center gap-2 text-gray-400 text-sm">
                                                            <CheckCircle size={16} className="text-green-400" />
                                                            <span>{concept}</span>
                                                        </div>
                                                    ))}
                                                    <button className="w-full mt-4 py-3 bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-xl font-medium hover:from-purple-500 hover:to-violet-500 transition-all">
                                                        {t('treehouse.continueCourse')}
                                                    </button>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </section>

            {/* Learning Paths */}
            <section className="py-24 bg-slate-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className={`text-4xl font-bold text-white mb-4 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {t('treehouse.learningPaths')}
                        </h2>
                        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                            {t('treehouse.learningPathsDesc')}
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: t('treehouse.path1Title'), desc: t('treehouse.path1Desc'), icon: UserPlus, color: 'from-purple-500 to-violet-600' },
                            { title: t('treehouse.path2Title'), desc: t('treehouse.path2Desc'), icon: Briefcase, color: 'from-blue-500 to-cyan-600' },
                            { title: t('treehouse.path3Title'), desc: t('treehouse.path3Desc'), icon: GraduationCap, color: 'from-emerald-500 to-green-600' },
                        ].map((path, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.15 }}
                                className="group p-8 rounded-3xl bg-gradient-to-b from-white/[0.08] to-transparent border border-white/10 hover:border-purple-500/30 transition-all duration-500 hover:-translate-y-2"
                            >
                                <div className={`w-16 h-16 mb-6 bg-gradient-to-br ${path.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                    <path.icon className="text-white" size={28} />
                                </div>
                                <h3 className={`text-xl font-semibold text-white mb-3 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                    {path.title}
                                </h3>
                                <p className="text-gray-400 leading-relaxed mb-6">
                                    {path.desc}
                                </p>
                                <button className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 font-medium transition-colors">
                                    {t('common.learnMore')}
                                    <ChevronRight size={16} />
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Resources Section */}
            <section className="py-24 bg-slate-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className={`text-3xl font-bold text-white mb-12 text-center ${isAr ? 'font-cairo' : 'font-inter'}`}>
                        {t('treehouse.resources')}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {[
                            { icon: Video, title: isAr ? 'مكتبة الفيديو' : 'Video Library', count: '200+' },
                            { icon: FileText, title: isAr ? 'المستندات والنشرات' : 'Documents & Publications', count: '150+' },
                            { icon: Headphones, title: isAr ? 'البودكاست' : 'Podcasts', count: '50+' },
                            { icon: BookOpen, title: isAr ? 'الأدلة الإرشادية' : 'Guides & Manuals', count: '80+' },
                        ].map((resource, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition-all duration-300 group cursor-pointer text-center"
                            >
                                <div className="w-14 h-14 mx-auto mb-4 bg-purple-500/10 rounded-2xl flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
                                    <resource.icon className="text-purple-400" size={28} />
                                </div>
                                <h3 className={`text-white font-medium mb-1 ${isAr ? 'font-cairo' : 'font-inter'}`}>{resource.title}</h3>
                                <p className="text-gray-500 text-sm">{resource.count} {isAr ? 'عنصر' : 'items'}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Treehouse;

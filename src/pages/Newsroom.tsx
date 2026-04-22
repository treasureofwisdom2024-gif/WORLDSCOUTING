import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Tag, Share2, Search, Filter, ArrowRight, Clock, Newspaper } from 'lucide-react';
import { useSanityData } from '../hooks/useSanity';
import { urlFor } from '../lib/sanity';
import { NewsItem } from '../types/news';
import YoutubeGallery from '../components/YoutubeGallery';

const Newsroom = () => {
    const { t, i18n } = useTranslation();
    const isAr = i18n.language === 'ar';
    const [activeCategory, setActiveCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    // Fetch news from Sanity
    const { data: sanityNews, loading } = useSanityData<NewsItem[]>(`
        *[_type == "news"] | order(date desc) {
            "id": _id,
            "title": select(
                $lang == "ar" => titleAr,
                titleEn
            ),
            "excerpt": select(
                $lang == "ar" => excerptAr,
                excerptEn
            ),
            date,
            category,
            "image": image.asset->url
        }
    `, { lang: i18n.language });

    const staticNews = t('newsroom.newsItems', { returnObjects: true }) as NewsItem[];

    const finalNews = useMemo(() => {
        if (sanityNews && sanityNews.length > 0) {
            return sanityNews;
        }
        return staticNews;
    }, [sanityNews, staticNews]);

    const categories = Object.entries(t('newsroom.categories', { returnObjects: true }) as Record<string, string>);

    const filteredNews = finalNews.filter(item => {
        const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const getCategoryColor = (category: string) => {
        const colors: Record<string, string> = {
            conference: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
            partnership: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
            branding: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
            growth: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
            event: 'bg-pink-500/20 text-pink-300 border-pink-500/30',
            program: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
        };
        return colors[category] || 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    };

    return (
        <div className="min-h-screen pt-20">
            {/* Hero Section */}
            <section className="relative py-24 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img src="/images/newsroom.jpg" alt="Newsroom" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/95 to-slate-950/80" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-purple-900/40 via-transparent to-transparent" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <Newspaper className="text-purple-400" size={32} />
                            <span className="text-purple-300 font-medium">{t('newsroom.latestNews')}</span>
                        </div>
                        <h1 className={`text-5xl sm:text-6xl font-bold text-white mb-6 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {t('newsroom.title')}
                        </h1>
                        <p className="text-xl text-gray-300 max-w-2xl">
                            {t('newsroom.subtitle')}
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Filters & Search */}
            <section className="py-8 bg-slate-900/50 sticky top-20 z-30 backdrop-blur-xl border-b border-white/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                        {/* Category Filters */}
                        <div className="flex flex-wrap gap-2">
                            {categories.map(([key, value]) => (
                                <button
                                    key={key}
                                    onClick={() => setActiveCategory(key)}
                                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${activeCategory === key
                                            ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/25'
                                            : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                                        }`}
                                >
                                    {value}
                                </button>
                            ))}
                        </div>

                        {/* Search */}
                        <div className="relative w-full md:w-80">
                            <Search className="absolute start-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder={t('common.search')}
                                className="w-full ps-11 pe-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 text-sm"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* News Grid */}
            <section className="py-16 bg-slate-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeCategory + searchQuery}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                        >
                            {filteredNews.map((item, idx) => (
                                <motion.article
                                    key={item.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                                    className="group rounded-3xl bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/10 overflow-hidden hover:border-purple-500/30 transition-all duration-500 hover:-translate-y-2"
                                >
                                    {/* Image */}
                                    <div className="relative h-52 overflow-hidden">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                                        <div className="absolute top-4 start-4">
                                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium border ${getCategoryColor(item.category)}`}>
                                                <Tag size={12} />
                                                {(t('newsroom.categories', { returnObjects: true }) as Record<string, string>)[item.category] || item.category}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-6">
                                        <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                                            <span className="flex items-center gap-1.5">
                                                <Calendar size={14} />
                                                {item.date}
                                            </span>
                                        </div>

                                        <h3 className={`text-xl font-semibold text-white mb-3 line-clamp-2 group-hover:text-purple-300 transition-colors ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                            {item.title}
                                        </h3>

                                        <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 mb-6">
                                            {item.excerpt}
                                        </p>

                                        <div className="flex items-center justify-between">
                                            <button className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors group/btn">
                                                {t('newsroom.readMore')}
                                                <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                                            </button>
                                            <button className="p-2 text-gray-400 hover:text-purple-400 transition-colors">
                                                <Share2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </motion.article>
                            ))}
                        </motion.div>
                    </AnimatePresence>

                    {filteredNews.length === 0 && (
                        <div className="text-center py-20">
                            <Search className="mx-auto text-gray-500 mb-4" size={48} />
                            <p className="text-gray-400 text-lg">{t('common.noResults')}</p>
                        </div>
                    )}
                </div>
            </section>

            {/* YouTube Gallery Section */}
            <YoutubeGallery />

            {/* Media Resources Section */}
            <section className="py-20 bg-slate-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className={`text-3xl font-bold text-white mb-12 text-center ${isAr ? 'font-cairo' : 'font-inter'}`}>
                        {t('newsroom.mediaResources')}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { title: t('newsroom.mediaKit'), desc: isAr ? 'شعارات، صور، وإرشادات العلامة التجارية' : 'Logos, images, and brand guidelines', icon: '📦' },
                            { title: t('newsroom.contactPress'), desc: isAr ? 'تواصل مع فريق الإعلام لدينا' : 'Contact our press team', icon: '📧' },
                            { title: t('newsroom.subscribe'), desc: isAr ? 'احصل على آخر الأخبار مباشرة' : 'Get the latest news directly', icon: '🔔' },
                        ].map((resource, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition-all duration-300 group cursor-pointer"
                            >
                                <span className="text-4xl mb-4 block">{resource.icon}</span>
                                <h3 className={`text-xl font-semibold text-white mb-2 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                    {resource.title}
                                </h3>
                                <p className="text-gray-400">{resource.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Newsroom;
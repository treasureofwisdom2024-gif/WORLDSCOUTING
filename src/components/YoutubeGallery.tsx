import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayCircle, Calendar, ExternalLink, X } from 'lucide-react';
import settings from '../data/settings.json';

const YoutubeIcon = ({ size = 22, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
  </svg>
);

interface YoutubeVideo {
    id: string;
    title: string;
    thumbnail: string;
    link: string;
    pubDate: string;
    author: string;
}

const YoutubeGallery = () => {
    const { t, i18n } = useTranslation();
    const isAr = i18n.language === 'ar';
    const [videos, setVideos] = useState<YoutubeVideo[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeVideo, setActiveVideo] = useState<string | null>(null);
    
    // Get sections from settings
    const sections = settings.youtube?.sections || [];
    const [activeSectionId, setActiveSectionId] = useState(sections[0]?.id || "latest");
    const channelHandle = settings.youtube?.handle || "@WorldScouting";

    const activeSection = sections.find(s => s.id === activeSectionId) || sections[0];

    useEffect(() => {
        const fetchVideos = async () => {
            try {
                setLoading(true);
                // Support both channel and playlist feeds
                const feedParam = activeSection?.type === 'playlist' 
                    ? `playlist_id=${activeSection?.youtubeId}` 
                    : `channel_id=${activeSection?.youtubeId || "UCsjFuaWLqlHSFt3W4S9qePA"}`;
                
                const rssUrl = encodeURIComponent(`https://www.youtube.com/feeds/videos.xml?${feedParam}`);
                const response = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${rssUrl}`);
                
                if (!response.ok) throw new Error('Failed to fetch videos');
                
                const data = await response.json();
                
                if (data.status === 'ok') {
                    const formattedVideos: YoutubeVideo[] = data.items.map((item: any) => {
                        // Extract video ID from link
                        const videoId = item.link.split('v=')[1] || item.link.split('/').pop();
                        return {
                            id: videoId,
                            title: item.title,
                            // Use high quality thumbnail
                            thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
                            link: item.link,
                            pubDate: new Date(item.pubDate).toLocaleDateString(isAr ? 'ar-EG' : 'en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            }),
                            author: item.author
                        };
                    });
                    setVideos(formattedVideos);
                } else {
                    throw new Error(data.message || 'Error parsing feed');
                }
            } catch (err) {
                console.error('Error fetching YouTube videos:', err);
                setError(isAr ? 'تعذر تحميل الفيديوهات في الوقت الحالي.' : 'Unable to load videos at this time.');
            } finally {
                setLoading(false);
            }
        };

        fetchVideos();
    }, [activeSectionId, isAr, activeSection]);



    return (
        <section className="py-16 bg-slate-950/50 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-red-600/10 blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 rounded-full bg-red-900/10 blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-red-500/20 p-3 rounded-2xl">
                                <YoutubeIcon className="text-red-500 w-8 h-8" />
                            </div>
                            <div>
                                <h2 className={`text-3xl md:text-4xl font-bold text-white ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                    {isAr ? 'مكتبة الفيديو' : 'Video Library'}
                                </h2>
                                <p className="text-red-400 font-medium mt-1">{channelHandle}</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Tabs / Sections */}
                {sections.length > 0 && (
                    <div className="flex flex-wrap gap-3 mb-8">
                        {sections.map((section) => (
                            <button
                                key={section.id}
                                onClick={() => setActiveSectionId(section.id)}
                                className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-300 ${
                                    activeSectionId === section.id 
                                    ? 'bg-red-600 text-white shadow-lg shadow-red-900/40' 
                                    : 'bg-slate-800 text-gray-400 hover:bg-slate-700 hover:text-white'
                                } ${isAr ? 'font-cairo' : 'font-inter'}`}
                            >
                                {isAr ? section.titleAr : section.titleEn}
                            </button>
                        ))}
                    </div>
                )}

                {/* Video Grid */}
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <div className="w-12 h-12 border-4 border-red-500/20 border-t-red-500 rounded-full animate-spin mb-4"></div>
                        <p className="text-gray-400 font-medium">{isAr ? 'جاري تحميل الفيديوهات...' : 'Loading videos...'}</p>
                    </div>
                ) : error ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center px-4 bg-slate-900/50 rounded-2xl border border-white/5">
                        <YoutubeIcon className="w-16 h-16 text-gray-600 mb-4 opacity-50" />
                        <p className="text-red-400 font-medium">{error}</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {videos.map((video, idx) => (
                        <motion.button
                            key={video.id}
                            onClick={() => setActiveVideo(video.id)}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            className="group block w-full text-start rounded-2xl overflow-hidden bg-slate-900 border border-white/5 hover:border-red-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-900/20"
                        >
                            {/* Thumbnail Container */}
                            <div className="relative aspect-video overflow-hidden bg-slate-800">
                                <img 
                                    src={video.thumbnail} 
                                    alt={video.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300" />
                                
                                {/* Play Button Overlay */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="bg-red-600/90 text-white p-3 rounded-full backdrop-blur-sm transform scale-75 group-hover:scale-100 transition-transform duration-500 delay-100 shadow-[0_0_30px_rgba(220,38,38,0.6)]">
                                        <PlayCircle size={32} className="fill-current" />
                                    </div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-5">
                                <h3 className={`text-white font-semibold text-lg leading-snug mb-3 line-clamp-2 group-hover:text-red-400 transition-colors ${isAr ? 'font-cairo' : 'font-inter'}`} title={video.title}>
                                    {video.title}
                                </h3>
                                
                                <div className="flex items-center justify-between text-sm text-gray-400">
                                    <div className="flex items-center gap-1.5">
                                        <Calendar size={14} className="text-gray-500" />
                                        <span>{video.pubDate}</span>
                                    </div>
                                </div>
                            </div>
                        </motion.button>
                    ))}
                </div>
                )}
            </div>

            {/* Video Modal Player */}
            <AnimatePresence>
                {activeVideo && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-sm"
                        onClick={() => setActiveVideo(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl shadow-red-900/20 border border-white/10"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setActiveVideo(null)}
                                className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-red-600 text-white rounded-full backdrop-blur-md transition-colors"
                            >
                                <X size={24} />
                            </button>
                            
                            {/* Iframe player with modest branding and no related videos from other channels */}
                            <iframe
                                src={`https://www.youtube-nocookie.com/embed/${activeVideo}?autoplay=1&rel=0&modestbranding=1&iv_load_policy=3&showinfo=0`}
                                title="YouTube video player"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                                className="w-full h-full"
                            ></iframe>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default YoutubeGallery;

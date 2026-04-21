import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Send, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { useState } from 'react';

const Footer = () => {
    const { t, i18n } = useTranslation();
    const isAr = i18n.language === 'ar';
    const [email, setEmail] = useState('');

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            alert(isAr ? 'شكراً لاشتراكك!' : 'Thank you for subscribing!');
            setEmail('');
        }
    };

    return (
        <footer className="bg-slate-950 border-t border-white/10 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <Link to="/" className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-violet-600 rounded-xl flex items-center justify-center">
                                <img src="/images/scout-emblem.jpg" alt="WOSM" className="w-8 h-8 rounded-lg object-cover" />
                            </div>
                            <div>
                                <span className={`text-white font-bold text-lg ${isAr ? 'font-cairo' : 'font-inter'}`}>WOSM</span>
                                <span className="block text-xs text-purple-400">World Scouting</span>
                            </div>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            {t('footer.description')}
                        </p>
                        <div className="flex gap-3">
                            {[Facebook, Twitter, Instagram, Youtube].map((Icon, idx) => (
                                <a
                                    key={idx}
                                    href="#"
                                    className="w-10 h-10 bg-white/5 hover:bg-purple-500/20 border border-white/10 rounded-xl flex items-center justify-center text-gray-400 hover:text-purple-400 transition-all duration-300"
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className={`text-white font-semibold mb-6 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {t('footer.quickLinks')}
                        </h3>
                        <ul className="space-y-3">
                            {[
                                { label: t('nav.home'), path: '/' },
                                { label: t('nav.about'), path: '#' },
                                { label: t('nav.newsroom'), path: '/newsroom' },
                                { label: t('nav.treehouse'), path: '/treehouse' },
                                { label: t('nav.woodBadge'), path: '/wood-badge' },
                                { label: t('nav.accessibility'), path: '/accessibility' },
                            ].map((link, idx) => (
                                <li key={idx}>
                                    <Link
                                        to={link.path}
                                        className="text-gray-400 hover:text-purple-400 text-sm transition-colors duration-300"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className={`text-white font-semibold mb-6 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {t('footer.resources')}
                        </h3>
                        <ul className="space-y-3">
                            {[
                                t('newsroom.mediaKit'),
                                t('newsroom.archive'),
                                t('footer.privacy'),
                                t('footer.terms'),
                                t('footer.accessibility'),
                                t('common.download'),
                            ].map((item, idx) => (
                                <li key={idx}>
                                    <a href="#" className="text-gray-400 hover:text-purple-400 text-sm transition-colors duration-300">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter & Contact */}
                    <div>
                        <h3 className={`text-white font-semibold mb-6 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {t('footer.newsletter')}
                        </h3>
                        <form onSubmit={handleSubscribe} className="mb-6">
                            <div className="relative">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder={t('footer.newsletterPlaceholder')}
                                    className="w-full px-4 py-3 pr-12 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 text-sm"
                                />
                                <button
                                    type="submit"
                                    className="absolute end-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-purple-500 hover:bg-purple-400 rounded-lg flex items-center justify-center text-white transition-colors duration-300"
                                >
                                    <Send size={14} />
                                </button>
                            </div>
                        </form>

                        <div className="space-y-3">
                            <a href={`mailto:${t('footer.email').split(': ')[1] || 'info@scout.org'}`} className="flex items-center gap-3 text-gray-400 hover:text-purple-400 text-sm transition-colors">
                                <Mail size={16} />
                                <span>{t('footer.email')}</span>
                            </a>
                            <a href={`tel:${t('footer.phone').split(': ')[1]}`}
                                className="flex items-center gap-3 text-gray-400 hover:text-purple-400 text-sm transition-colors"
                            >
                                <Phone size={16} />
                                <span>{t('footer.phone')}</span>
                            </a>
                            <div className="flex items-start gap-3 text-gray-400 text-sm">
                                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                                <span>{t('footer.address')}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm text-center md:text-start">
                        {t('footer.copyright')}
                    </p>
                    <div className="flex gap-6">
                        <a href="#" className="text-gray-500 hover:text-purple-400 text-sm transition-colors">
                            {t('footer.privacy')}
                        </a>
                        <a href="#" className="text-gray-500 hover:text-purple-400 text-sm transition-colors">
                            {t('footer.terms')}
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
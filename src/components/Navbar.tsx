import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
    Menu, X, Globe, ShoppingCart, Store, LogIn, User, 
    ChevronDown, LogOut, BookOpen, GraduationCap, 
    Library, Newspaper, Trophy, Info, Users, TreePine,
    Calendar, Phone, LayoutGrid
} from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import logoImage from "@/assets/مدينة الفهود الكشفية الأرشادية لذوي الهمم والأسوياء_1.png";

const Navbar = () => {
    const { i18n, t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [showExploreMenu, setShowExploreMenu] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const isAr = i18n.language === 'ar';
    const { totalItems, toggleCart } = useCart();
    const { user, isAuthenticated, logout } = useAuth();

    const toggleLanguage = () => {
        const newLang = isAr ? 'en' : 'ar';
        i18n.changeLanguage(newLang);
        document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = newLang;
    };

    const handleLogout = () => {
        logout();
        setShowUserMenu(false);
        navigate('/');
    };

    const primaryLinks = [
        { path: '/', label: t('nav.home') },
        { path: '/who-we-are', label: t('nav.about') },
        { path: '/what-we-do', label: t('nav.whatWeDo') },
        { path: '/programs', label: t('nav.programs') },
    ];

    const secondaryLinks = [
        { path: '/events', label: t('nav.events'), icon: Calendar },
        { path: '/newsroom', label: t('nav.newsroom'), icon: Newspaper },
        { path: '/treehouse', label: t('nav.treehouse'), icon: TreePine },
        { path: '/accessibility', label: t('nav.accessibility'), icon: Users },
        { path: '/wood-badge', label: t('nav.woodBadge'), icon: Trophy },
        { path: '/shop', label: t('nav.shop'), icon: Store },
        { path: '/contact', label: t('nav.contact'), icon: Phone },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-2xl border-b border-white/5 h-24 flex items-center">
            <div className="max-w-[1600px] mx-auto px-6 md:px-12 w-full">
                <div className="flex items-center justify-between">
                    {/* Logo & Primary Nav */}
                    <div className="flex items-center gap-12">
                        <Link to="/" className="flex items-center gap-6 group">
                            <div className="relative">
                                <div className="absolute inset-0 bg-green-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500" />
                                <div className="relative w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-all duration-500 border border-white/10 overflow-hidden">
                                    <img src={logoImage} alt="Leopard Scout City" className="w-14 h-14 object-contain" />
                                </div>
                            </div>
                            <div className="hidden xl:block">
                                <span className={`text-2xl font-black text-white tracking-tighter block leading-none ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                    {isAr ? 'مدينة الفهود' : 'Leopard City'}
                                </span>
                                <span className="text-[10px] uppercase tracking-[0.3em] text-green-400 font-black mt-1 block">Scout & Guide Hub</span>
                            </div>
                        </Link>

                        {/* Desktop Primary Nav */}
                        <div className="hidden lg:flex items-center gap-2">
                            {primaryLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`px-5 py-3 rounded-2xl text-sm font-black transition-all duration-300 ${location.pathname === link.path
                                            ? 'bg-green-500/10 text-green-400'
                                            : 'text-slate-300 hover:text-white hover:bg-white/5'
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            
                            {/* Explore Dropdown */}
                            <div className="relative" onMouseEnter={() => setShowExploreMenu(true)} onMouseLeave={() => setShowExploreMenu(false)}>
                                <button
                                    className={`px-5 py-3 rounded-2xl text-sm font-black transition-all duration-300 flex items-center gap-2 text-slate-300 hover:text-white hover:bg-white/5`}
                                >
                                    <LayoutGrid size={18} />
                                    <span>{isAr ? 'استكشف' : 'Explore'}</span>
                                    <ChevronDown size={14} className={`transition-transform duration-300 ${showExploreMenu ? 'rotate-180' : ''}`} />
                                </button>

                                <AnimatePresence>
                                    {showExploreMenu && (
                                        <motion.div 
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            className="absolute top-full mt-2 start-0 w-[480px] bg-slate-900/95 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] shadow-[0_30px_100px_rgba(0,0,0,0.5)] z-50 p-6 grid grid-cols-2 gap-4"
                                        >
                                            {secondaryLinks.map((link) => (
                                                <Link
                                                    key={link.path}
                                                    to={link.path}
                                                    className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all group"
                                                >
                                                    <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-green-500/10 group-hover:text-green-400 transition-all">
                                                        <link.icon size={20} />
                                                    </div>
                                                    <div>
                                                        <span className="block text-sm font-black text-white group-hover:text-green-400 transition-colors">{link.label}</span>
                                                        <span className="text-[10px] text-slate-500 uppercase tracking-wider">{link.path.replace('/', '')}</span>
                                                    </div>
                                                </Link>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>

                    {/* Right Side Actions */}
                    <div className="flex items-center gap-4">
                        {/* Cart */}
                        <button
                            onClick={toggleCart}
                            className="relative w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-slate-300 hover:text-white hover:border-green-500/30 transition-all duration-300 group shadow-xl"
                        >
                            <ShoppingCart size={22} className="group-hover:scale-110 transition-transform" />
                            {totalItems > 0 && (
                                <span className="absolute -top-1 -end-1 w-6 h-6 bg-green-500 text-slate-950 text-[10px] font-black rounded-full flex items-center justify-center border-2 border-slate-950 animate-pulse">
                                    {totalItems > 99 ? '99+' : totalItems}
                                </span>
                            )}
                        </button>

                        {/* Language */}
                        <button
                            onClick={toggleLanguage}
                            className="hidden md:flex items-center gap-3 h-14 px-6 bg-white/5 border border-white/10 rounded-2xl text-white font-black text-sm hover:bg-white/10 transition-all shadow-xl"
                        >
                            <Globe size={18} className="text-green-400" />
                            <span>{t('nav.language')}</span>
                        </button>

                        {/* Auth */}
                        {isAuthenticated ? (
                            <div className="relative">
                                <button
                                    onClick={() => setShowUserMenu(!showUserMenu)}
                                    className="flex items-center gap-3 p-2 pr-5 bg-green-500/10 border border-green-500/20 rounded-2xl hover:bg-green-500/20 transition-all h-14"
                                >
                                    <img
                                        src={user?.avatar || '/images/avatar.jpg'}
                                        alt={user?.name || 'User'}
                                        className="w-10 h-10 rounded-xl object-cover border border-white/10"
                                    />
                                    <span className="text-sm font-black text-white hidden sm:block max-w-[120px] truncate">
                                        {user?.name?.split(' ')[0]}
                                    </span>
                                    <ChevronDown size={14} className={`text-slate-400 transition-transform duration-300 ${showUserMenu ? 'rotate-180' : ''}`} />
                                </button>

                                <AnimatePresence>
                                    {showUserMenu && (
                                        <>
                                            <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)} />
                                            <motion.div 
                                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                className="absolute top-full mt-2 end-0 w-64 bg-slate-900 border border-white/10 rounded-[2rem] shadow-[0_30px_100px_rgba(0,0,0,0.5)] z-50 overflow-hidden"
                                            >
                                                <div className="p-6 bg-gradient-to-br from-green-900/30 to-slate-900 border-b border-white/10">
                                                    <p className="text-white font-black text-lg truncate">{user?.name}</p>
                                                    <p className="text-slate-500 text-xs truncate">{user?.email}</p>
                                                </div>
                                                <div className="p-3">
                                                    <Link to="/profile" onClick={() => setShowUserMenu(false)} className="flex items-center gap-4 px-4 py-3 text-slate-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors font-bold">
                                                        <User size={18} /><span>{isAr ? 'الملف الشخصي' : 'Profile'}</span>
                                                    </Link>
                                                    {user?.role === 'admin' && (
                                                        <Link to="/admin" onClick={() => setShowUserMenu(false)} className="flex items-center gap-4 px-4 py-3 text-slate-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors font-bold">
                                                            <Trophy size={18} /><span>{isAr ? 'لوحة التحكم' : 'Admin Panel'}</span>
                                                        </Link>
                                                    )}
                                                    <div className="h-px bg-white/5 my-2 mx-4" />
                                                    <button onClick={handleLogout} className="w-full flex items-center gap-4 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-colors font-bold">
                                                        <LogOut size={18} /><span>{isAr ? 'تسجيل الخروج' : 'Sign Out'}</span>
                                                    </button>
                                                </div>
                                            </motion.div>
                                        </>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : (
                            <button onClick={() => navigate('/auth')} className="h-14 px-8 bg-green-600 text-slate-950 rounded-2xl font-black text-sm hover:bg-green-500 transition-all shadow-xl shadow-green-600/20 active:scale-95">
                                {isAr ? 'انضم إلينا' : 'Join Us'}
                            </button>
                        )}

                        {/* Mobile Toggle */}
                        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden w-14 h-14 flex items-center justify-center text-slate-300 hover:text-white transition-colors bg-white/5 rounded-2xl border border-white/10">
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-[60] bg-slate-950 flex flex-col"
                    >
                        <div className="p-6 flex items-center justify-between border-b border-white/5">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center border border-white/10">
                                    <img src={logoImage} alt="Leopard Scout City" className="w-10 h-10 object-contain" />
                                </div>
                                <span className="font-black text-xl text-white">{isAr ? 'مدينة الفهود' : 'Leopard City'}</span>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="w-12 h-12 flex items-center justify-center bg-white/5 rounded-xl">
                                <X size={24} />
                            </button>
                        </div>
                        
                        <div className="flex-1 overflow-y-auto p-6 space-y-2">
                            {[...primaryLinks, ...secondaryLinks].map((link) => {
                                const Icon = (link as any).icon;
                                return (
                                <Link 
                                    key={link.path} 
                                    to={link.path} 
                                    onClick={() => setIsOpen(false)} 
                                    className="flex items-center gap-4 p-5 rounded-3xl text-xl font-black text-slate-300 hover:text-green-400 hover:bg-green-500/10 transition-all"
                                >
                                    {Icon && <Icon size={24} />}
                                    {link.label}
                                </Link>
                                );
                            })}
                        </div>

                        <div className="p-8 border-t border-white/5 flex gap-4">
                            <button onClick={toggleLanguage} className="flex-1 h-16 bg-white/5 rounded-[2rem] font-black text-lg flex items-center justify-center gap-3">
                                <Globe size={20} />
                                {t('nav.language')}
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;

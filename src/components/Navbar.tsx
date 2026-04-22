import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
    Menu, X, Globe, ShoppingCart, Store, LogIn, User, 
    ChevronDown, LogOut, BookOpen, GraduationCap, 
    Library, Newspaper, Trophy, Info
} from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
    const { i18n, t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [showModulesMenu, setShowModulesMenu] = useState(false);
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

    const navLinks = [
        { path: '/', label: t('nav.home') },
        { path: '/academy', label: isAr ? 'الأكاديمية' : 'Academy', icon: GraduationCap },
        { path: '/library', label: isAr ? 'المكتبة' : 'Library', icon: Library },
        { path: '/newsroom', label: t('nav.newsroom'), icon: Newspaper },
        { path: '/shop', label: isAr ? 'المتجر' : 'Shop', icon: Store },
    ];

    const modules = [
        { path: '/visual-training', label: isAr ? 'التدريب المرئي' : 'Visual Training' },
        { path: '/treehouse', label: t('nav.treehouse') },
        { path: '/wood-badge', label: t('nav.woodBadge') },
        { path: '/inclusive-library', label: isAr ? 'المكتبة الدامجة' : 'Inclusive Library' },
        { path: '/games', label: isAr ? 'الألعاب' : 'Games' },
        { path: '/events', label: isAr ? 'الفعاليات' : 'Events' },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-xl border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-violet-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/25 group-hover:shadow-purple-500/40 transition-all duration-300 group-hover:scale-105">
                            <img src="/images/scout-emblem.jpg" alt="Scout Emblem" className="w-8 h-8 rounded-lg object-cover" />
                        </div>
                        <div className="hidden sm:block">
                            <span className={`text-white font-bold text-lg ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                WOSM
                            </span>
                            <span className="block text-xs text-purple-400">World Scouting</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-2 ${location.pathname === link.path
                                        ? 'bg-purple-500/20 text-purple-300'
                                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                {link.icon && <link.icon size={16} />}
                                {link.label}
                            </Link>
                        ))}

                        {/* More Modules Dropdown */}
                        <div className="relative">
                            <button
                                onMouseEnter={() => setShowModulesMenu(true)}
                                onClick={() => setShowModulesMenu(!showModulesMenu)}
                                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-2 text-gray-300 hover:text-white hover:bg-white/5`}
                            >
                                <ChevronDown size={16} className={`transition-transform ${showModulesMenu ? 'rotate-180' : ''}`} />
                                {isAr ? 'المزيد' : 'More'}
                            </button>

                            {showModulesMenu && (
                                <div 
                                    onMouseLeave={() => setShowModulesMenu(false)}
                                    className="absolute top-full mt-2 start-0 w-56 bg-slate-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50 p-2"
                                >
                                    {modules.map((mod) => (
                                        <Link
                                            key={mod.path}
                                            to={mod.path}
                                            onClick={() => setShowModulesMenu(false)}
                                            className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors text-sm"
                                        >
                                            {mod.label}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Side Actions */}
                    <div className="flex items-center gap-3">
                        {/* Cart Button */}
                        <button
                            onClick={toggleCart}
                            className="relative p-2.5 bg-white/5 border border-white/10 rounded-xl text-gray-300 hover:text-white hover:border-purple-500/30 transition-all duration-300 group"
                        >
                            <ShoppingCart size={20} className="group-hover:scale-110 transition-transform" />
                            {totalItems > 0 && (
                                <span className="absolute -top-1 -end-1 w-5 h-5 bg-gradient-to-r from-purple-500 to-violet-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-pulse-glow">
                                    {totalItems > 99 ? '99+' : totalItems}
                                </span>
                            )}
                        </button>

                        {/* Language Toggle */}
                        <button
                            onClick={toggleLanguage}
                            className="hidden sm:flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-xl font-medium text-sm hover:from-purple-500 hover:to-violet-500 transition-all duration-300 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40"
                        >
                            <Globe size={16} />
                            <span>{t('nav.language')}</span>
                        </button>

                        {/* Auth Section */}
                        {isAuthenticated ? (
                            <div className="relative">
                                <button
                                    onClick={() => setShowUserMenu(!showUserMenu)}
                                    className="flex items-center gap-2 p-1.5 pr-3 bg-white/5 border border-white/10 rounded-xl hover:border-purple-500/30 transition-all"
                                >
                                    <img
                                        src={user?.avatar || '/images/avatar.jpg'}
                                        alt={user?.name || 'User'}
                                        className="w-8 h-8 rounded-lg object-cover"
                                    />
                                    <span className={`text-sm font-medium text-white hidden md:block max-w-[100px] truncate ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                        {user?.name?.split(' ')[0]}
                                    </span>
                                    <ChevronDown size={14} className={`text-gray-400 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
                                </button>

                                {showUserMenu && (
                                    <>
                                        <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)} />
                                        <div className="absolute top-full mt-2 end-0 w-56 bg-slate-900 border border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden">
                                            <div className="p-4 bg-gradient-to-r from-purple-900/50 to-violet-900/30 border-b border-white/10">
                                                <p className={`text-white font-medium ${isAr ? 'font-cairo' : 'font-inter'}`}>{user?.name}</p>
                                                <p className="text-gray-400 text-xs">{user?.email}</p>
                                            </div>
                                            <div className="py-2">
                                                <Link to="/profile" onClick={() => setShowUserMenu(false)} className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                                                    <User size={16} /><span className="text-sm">{isAr ? 'الملف الشخصي' : 'Profile'}</span>
                                                </Link>
                                                {user?.role === 'admin' && (
                                                    <Link to="/admin" onClick={() => setShowUserMenu(false)} className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                                                        <Trophy size={16} /><span className="text-sm">{isAr ? 'لوحة التحكم' : 'Admin Panel'}</span>
                                                    </Link>
                                                )}
                                                <hr className="border-white/10 my-1" />
                                                <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2.5 text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors">
                                                    <LogOut size={16} /><span className="text-sm">{isAr ? 'تسجيل الخروج' : 'Sign Out'}</span>
                                                </button>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        ) : (
                            <button onClick={() => navigate('/auth')} className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-medium text-sm hover:from-emerald-500 hover:to-teal-500 transition-all shadow-lg shadow-emerald-500/25">
                                <LogIn size={16} /><span className="hidden sm:inline">{isAr ? 'تسجيل الدخول' : 'Sign In'}</span>
                            </button>
                        )}

                        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 text-gray-300 hover:text-white transition-colors">
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="lg:hidden bg-slate-900/98 backdrop-blur-xl border-t border-white/10 overflow-y-auto max-h-[80vh]">
                    <div className="px-4 py-6 space-y-1">
                        {navLinks.map((link) => (
                            <Link key={link.path} to={link.path} onClick={() => setIsOpen(false)} className="block px-4 py-3 rounded-xl text-base font-medium text-gray-300 hover:text-white hover:bg-white/5">
                                {link.label}
                            </Link>
                        ))}
                        <div className="pt-2 pb-1 px-4 text-xs font-bold text-gray-500 uppercase tracking-widest">
                            {isAr ? 'المزيد من الأقسام' : 'More Sections'}
                        </div>
                        {modules.map((mod) => (
                            <Link key={mod.path} to={mod.path} onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5">
                                {mod.label}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;


import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Mail, Lock, Eye, EyeOff, User, ArrowRight, CheckCircle,
    AlertCircle, Loader2, Shield
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import logoImage from "@/assets/مدينة الفهود الكشفية الأرشادية لذوي الهمم والأسوياء_1.png";

type AuthMode = 'login' | 'register' | 'forgot';

const Auth = () => {
    const { t, i18n } = useTranslation();
    const isAr = i18n.language === 'ar';
    const { login, register, forgotPassword, socialLogin } = useAuth();

    const [mode, setMode] = useState<AuthMode>('login');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const [agreeTerms, setAgreeTerms] = useState(false);

    const resetForm = () => {
        setError(null);
        setSuccess(null);
        setEmail('');
        setPassword('');
        setName('');
    };

    const handleModeChange = (newMode: AuthMode) => {
        resetForm();
        setMode(newMode);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);
        setIsLoading(true);

        try {
            let result;
            switch (mode) {
                case 'login':
                    result = await login(email, password, rememberMe);
                    break;
                case 'register':
                    result = await register(name, email, password);
                    break;
                case 'forgot':
                    result = await forgotPassword(email);
                    break;
            }

            if (result?.success) {
                if (mode === 'forgot') {
                    setSuccess(isAr ? 'تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني' : 'Password reset link sent to your email');
                } else if (mode === 'register') {
                    setSuccess(isAr ? 'تم إنشاء حسابك بنجاح! مرحباً بك في مدينة الفهود الكشفية' : 'Account created successfully! Welcome to Leopard Scout City');
                }
            } else {
                setError(result?.error || (isAr ? 'بيانات الاعتماد غير صحيحة، يرجى المحاولة مرة أخرى' : 'Invalid credentials, please try again'));
            }
        } catch {
            setError(isAr ? 'حدث خطأ غير متوقع' : 'An unexpected error occurred');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSocialLogin = async (provider: 'google' | 'facebook' | 'apple') => {
        setError(null);
        setIsLoading(true);
        try {
            await socialLogin(provider);
        } catch {
            setError(isAr ? 'فشل تسجيل الدخول، يرجى المحاولة مرة أخرى' : 'Social login failed, please try again');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-slate-950">
            {/* Left Panel - Branding (Deep Red Scouting Theme) */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-red-800 via-red-900 to-black relative overflow-hidden">
                {/* Decorative Pattern */}
                <div className="absolute inset-0 opacity-[0.05]">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern id="scoutPattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                                <circle cx="20" cy="20" r="1" fill="white" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#scoutPattern)" />
                    </svg>
                </div>

                {/* Glow Effects */}
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-red-600/20 blur-[120px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-red-500/10 blur-[100px]" />

                {/* Content */}
                <div className="relative z-10 flex flex-col justify-center items-center p-16 text-center w-full">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="flex flex-col items-center"
                    >
                        {/* High-End Glow Logo */}
                        <div className="relative group mb-12">
                            <div className="absolute inset-0 bg-red-500 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-700" />
                            <motion.div 
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="relative w-48 h-48 md:w-64 md:h-64"
                            >
                                <img 
                                    src={logoImage} 
                                    alt="Leopard Scout City" 
                                    className="w-full h-full object-contain drop-shadow-[0_0_30px_rgba(239,68,68,0.3)]" 
                                />
                            </motion.div>
                        </div>

                        <h1 className={`text-4xl md:text-5xl font-black text-white mb-6 leading-tight ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {isAr ? 'مدينة الفهود الكشفية الإرشادية' : 'Leopard Scout & Guide City'}
                        </h1>
                        <p className="text-xl text-red-100/70 max-w-lg font-medium leading-relaxed">
                            {isAr 
                                ? 'منصة رائدة لتمكين ذوي الهمم والأسوياء في بيئة كشفية شاملة' 
                                : 'A leading platform empowering people with special abilities and their peers in an inclusive scouting environment'}
                        </p>

                        {/* Professional Stats */}
                        <div className="flex gap-12 mt-16 text-white/50">
                            <div className="text-center">
                                <div className="text-3xl font-black text-white">100%</div>
                                <div className="text-sm font-bold uppercase tracking-widest">{isAr ? 'شمولية' : 'Inclusive'}</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-black text-white">24/7</div>
                                <div className="text-sm font-bold uppercase tracking-widest">{isAr ? 'دعم' : 'Support'}</div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Right Panel - Form */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 lg:p-20 bg-white dark:bg-slate-900 min-h-screen">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={mode}
                        initial={{ opacity: 0, x: isAr ? -30 : 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: isAr ? 30 : -30 }}
                        transition={{ duration: 0.4 }}
                        className="w-full max-w-md"
                    >
                        {/* Header */}
                        <div className="mb-10">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-3">
                                {mode === 'login' && (isAr ? 'مرحباً بعودتك' : 'Welcome Back')}
                                {mode === 'register' && (isAr ? 'انضم إلينا' : 'Join Us')}
                                {mode === 'forgot' && (isAr ? 'استعادة الحساب' : 'Recover Account')}
                            </h2>
                            <p className="text-slate-500 dark:text-slate-400 font-medium">
                                {mode === 'login' && (isAr ? 'قم بتسجيل الدخول لمتابعة رحلتك الكشفية' : 'Sign in to continue your scouting journey')}
                                {mode === 'register' && (isAr ? 'ابدأ رحلتك في أكبر مدينة كشفية رقمية' : 'Start your journey in the largest digital scout city')}
                                {mode === 'forgot' && (isAr ? 'أدخل بريدك الإلكتروني لاستعادة كلمة المرور' : 'Enter your email to reset your password')}
                            </p>
                        </div>

                        {/* Success/Error Alerts */}
                        <AnimatePresence>
                            {success && (
                                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 rounded-2xl flex items-start gap-3">
                                    <CheckCircle className="text-green-500 mt-0.5" size={20} />
                                    <p className="text-green-700 dark:text-green-300 text-sm font-bold">{success}</p>
                                </motion.div>
                            )}
                            {error && (
                                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 rounded-2xl flex items-start gap-3">
                                    <AlertCircle className="text-red-500 mt-0.5" size={20} />
                                    <p className="text-red-700 dark:text-red-300 text-sm font-bold">{error}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Forms */}
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {mode === 'register' && (
                                <div>
                                    <label className="block text-sm font-black text-slate-700 dark:text-slate-300 mb-2">{isAr ? 'الاسم الكامل' : 'Full Name'}</label>
                                    <div className="relative">
                                        <User className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-400`} size={20} />
                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className={`w-full ${isAr ? 'pr-12' : 'pl-12'} py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-red-500 focus:bg-white rounded-2xl transition-all outline-none font-bold`}
                                            required
                                        />
                                    </div>
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-black text-slate-700 dark:text-slate-300 mb-2">{isAr ? 'البريد الإلكتروني' : 'Email'}</label>
                                <div className="relative">
                                    <Mail className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-400`} size={20} />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className={`w-full ${isAr ? 'pr-12' : 'pl-12'} py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-red-500 focus:bg-white rounded-2xl transition-all outline-none font-bold`}
                                        required
                                    />
                                </div>
                            </div>

                            {(mode === 'login' || mode === 'register') && (
                                <div>
                                    <label className="block text-sm font-black text-slate-700 dark:text-slate-300 mb-2">{isAr ? 'كلمة المرور' : 'Password'}</label>
                                    <div className="relative">
                                        <Lock className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-400`} size={20} />
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className={`w-full ${isAr ? 'pr-12 pl-12' : 'pl-12 pr-12'} py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-red-500 focus:bg-white rounded-2xl transition-all outline-none font-bold`}
                                            required
                                        />
                                        <button type="button" onClick={() => setShowPassword(!showPassword)} className={`absolute ${isAr ? 'left-4' : 'right-4'} top-1/2 -translate-y-1/2 text-slate-400`}>
                                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </button>
                                    </div>
                                </div>
                            )}

                            {mode === 'login' && (
                                <div className="flex items-center justify-between">
                                    <label className="flex items-center gap-2 cursor-pointer group">
                                        <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="w-5 h-5 rounded border-2 border-slate-300 text-red-600 focus:ring-red-500" />
                                        <span className="text-sm font-bold text-slate-600 group-hover:text-slate-900 transition-colors">{isAr ? 'تذكرني' : 'Remember me'}</span>
                                    </label>
                                    <button type="button" onClick={() => setMode('forgot')} className="text-sm font-black text-red-600 hover:text-red-700 transition-colors">{isAr ? 'نسيت كلمة المرور؟' : 'Forgot Password?'}</button>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full py-4 bg-red-600 text-white font-black text-xl rounded-2xl hover:bg-red-700 disabled:opacity-50 transition-all shadow-xl shadow-red-600/20 flex items-center justify-center gap-3"
                            >
                                {isLoading ? <Loader2 className="animate-spin" /> : (
                                    <>
                                        {mode === 'login' && (isAr ? 'تسجيل الدخول' : 'Sign In')}
                                        {mode === 'register' && (isAr ? 'إنشاء حساب' : 'Create Account')}
                                        {mode === 'forgot' && (isAr ? 'إرسال رابط الاستعادة' : 'Reset Password')}
                                        <ArrowRight size={22} />
                                    </>
                                )}
                            </button>
                        </form>

                        {mode !== 'forgot' && (
                            <div className="mt-8">
                                <div className="relative flex items-center py-5">
                                    <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
                                    <span className="flex-shrink-0 mx-4 text-slate-400 font-bold text-sm uppercase">
                                        {isAr ? 'أو سجل باستخدام' : 'Or continue with'}
                                    </span>
                                    <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <motion.button 
                                        whileHover={{ scale: 1.05 }} 
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => handleSocialLogin('google')}
                                        className="flex items-center justify-center gap-2 py-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-2xl font-bold text-slate-700 dark:text-slate-200 transition-colors"
                                    >
                                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                                        </svg>
                                        Google
                                    </motion.button>
                                    <motion.button 
                                        whileHover={{ scale: 1.05 }} 
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => handleSocialLogin('apple')}
                                        className="flex items-center justify-center gap-2 py-3 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 dark:text-slate-900 border border-transparent rounded-2xl font-bold text-white transition-colors"
                                    >
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.04 2.26-.74 3.58-.79 1.46-.06 2.8.52 3.65 1.5-3.13 1.83-2.6 5.98.48 7.23-.74 1.77-1.68 3.5-2.79 4.23M12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.35 2.37-1.87 4.29-3.74 4.25"/>
                                        </svg>
                                        Apple
                                    </motion.button>
                                </div>
                            </div>
                        )}

                        {/* Footer Links */}
                        <div className="mt-10 text-center">
                            <p className="text-slate-500 font-bold">
                                {mode === 'login' ? (
                                    <>
                                        {isAr ? 'ليس لديك حساب؟' : "Don't have an account?"}{' '}
                                        <button onClick={() => setMode('register')} className="text-red-600 hover:underline">{isAr ? 'سجل الآن' : 'Register Now'}</button>
                                    </>
                                ) : (
                                    <>
                                        {isAr ? 'لديك حساب بالفعل؟' : 'Already have an account?'}{' '}
                                        <button onClick={() => setMode('login')} className="text-red-600 hover:underline">{isAr ? 'تسجيل الدخول' : 'Sign In'}</button>
                                    </>
                                )}
                            </p>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Auth;
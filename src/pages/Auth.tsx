import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Mail, Lock, Eye, EyeOff, User, ArrowRight, CheckCircle,
    AlertCircle, Loader2, Shield
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

type AuthMode = 'login' | 'register' | 'forgot';

const Auth = () => {
    const { i18n } = useTranslation();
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
                    setSuccess(isAr ? 'تم إنشاء حسابك بنجاح! مرحباً بك في منظمة الكشافة العالمية' : 'Account created successfully! Welcome to World Scouting');
                }
            } else {
                setError(result?.error || (isAr ? 'حدث خطأ، يرجى المحاولة مرة أخرى' : 'An error occurred, please try again'));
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
        <div className="min-h-screen flex flex-col lg:flex-row bg-gray-50 dark:bg-slate-950">
            {/* Left Panel - Branding */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-purple-900 via-violet-900 to-indigo-950 relative overflow-hidden">
                {/* Decorative Cross Pattern */}
                <div className="absolute inset-0 opacity-5">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern id="crossPattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                                <path d="M20 0v40M0 20h40" stroke="white" strokeWidth="1" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#crossPattern)" />
                    </svg>
                </div>

                {/* Gradient Circles */}
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-purple-500/20 blur-3xl" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-violet-500/20 blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-indigo-500/10 blur-2xl" />

                {/* Fleur-de-lis Watermark */}
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.03]">
                    <svg viewBox="0 0 100 100" className="w-[600px] h-[600px] text-white fill-current">
                        <path d="M50 5 C50 5 35 25 35 45 C35 60 42 70 50 80 C58 70 65 60 65 45 C65 25 50 5 50 5 Z M50 15 C55 25 58 35 58 45 C58 55 54 62 50 72 C46 62 42 55 42 45 C42 35 45 25 50 15 Z M30 85 L50 95 L70 85 M25 75 L50 88 L75 75" />
                    </svg>
                </div>

                {/* Content */}
                <div className="relative z-10 flex flex-col justify-center items-center p-12 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        {/* Logo */}
                        <div className="w-24 h-24 bg-white/10 backdrop-blur-xl rounded-3xl flex items-center justify-center mb-8 border border-white/20 shadow-2xl">
                            <img src="/images/scout-emblem.jpg" alt="WOSM" className="w-16 h-16 rounded-2xl object-cover" />
                        </div>

                        <h1 className={`text-4xl font-bold text-white mb-4 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                            {isAr ? 'منظمة الكشافة العالمية' : 'World Organization of the Scout Movement'}
                        </h1>
                        <p className="text-lg text-purple-200/80 mb-12 max-w-md leading-relaxed">
                            {isAr ? 'انضم إلى أكبر حركة شبابية تعليمية في العالم' : "Join the world's largest educational youth movement"}
                        </p>

                        {/* Demo Credentials */}
                        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 max-w-sm">
                            <p className="text-purple-200 text-sm mb-3 font-medium">{isAr ? 'بيانات تجريبية:' : 'Demo Credentials:'}</p>
                            <div className="space-y-2 text-white font-mono text-sm">
                                <p><span className="text-purple-300">Email:</span> demo@scoutworld.org</p>
                                <p><span className="text-purple-300">Pass:</span> Scout2025!</p>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="flex gap-8 mt-12 text-white/60 text-sm">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-white">57M+</div>
                                <div>{isAr ? 'كشاف' : 'Scouts'}</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-white">173</div>
                                <div>{isAr ? 'دولة' : 'Countries'}</div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Right Panel - Form */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 lg:p-16 bg-white dark:bg-slate-900 min-h-screen">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={mode}
                        initial={{ opacity: 0, x: isAr ? -20 : 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: isAr ? 20 : -20 }}
                        transition={{ duration: 0.3 }}
                        className="w-full max-w-md"
                    >
                        {/* Mode Tabs */}
                        <div className="flex gap-2 mb-8 bg-gray-100 dark:bg-slate-800 p-1.5 rounded-xl">
                            {[{ key: 'login', label: isAr ? 'تسجيل الدخول' : 'Sign In' }, { key: 'register', label: isAr ? 'إنشاء حساب' : 'Register' }].map((tab) => (
                                <button
                                    key={tab.key}
                                    onClick={() => handleModeChange(tab.key as AuthMode)}
                                    className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${mode === tab.key
                                            ? 'bg-white dark:bg-slate-700 text-purple-600 dark:text-purple-400 shadow-sm'
                                            : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                                        }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Success Message */}
                        {success && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl flex items-start gap-3"
                            >
                                <CheckCircle className="text-green-500 mt-0.5 flex-shrink-0" size={20} />
                                <p className="text-green-700 dark:text-green-300 text-sm">{success}</p>
                            </motion.div>
                        )}

                        {/* Error Message */}
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl flex items-start gap-3"
                            >
                                <AlertCircle className="text-red-500 mt-0.5 flex-shrink-0" size={20} />
                                <p className="text-red-700 dark:text-red-300 text-sm">{error}</p>
                            </motion.div>
                        )}

                        {/* Forms */}
                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Name Field (Register only) */}
                            {mode === 'register' && (
                                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                                    <label className={`block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                        {isAr ? 'الاسم الكامل' : 'Full Name'}
                                    </label>
                                    <div className="relative">
                                        <User className={`absolute ${isAr ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 text-gray-400`} size={18} />
                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder={isAr ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                                            className={`w-full ${isAr ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-3 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all`}
                                            required={mode === 'register'}
                                        />
                                    </div>
                                </motion.div>
                            )}

                            {/* Email Field */}
                            <div>
                                <label className={`block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                    {isAr ? 'البريد الإلكتروني' : 'Email Address'}
                                </label>
                                <div className="relative">
                                    <Mail className={`absolute ${isAr ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 text-gray-400`} size={18} />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="example@scout.org"
                                        className={`w-full ${isAr ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-3 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all`}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Password Field (Login & Register only) */}
                            {(mode === 'login' || mode === 'register') && (
                                <div>
                                    <label className={`block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                        {isAr ? 'كلمة المرور' : 'Password'}
                                    </label>
                                    <div className="relative">
                                        <Lock className={`absolute ${isAr ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 text-gray-400`} size={18} />
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="••••••••"
                                            className={`w-full ${isAr ? 'pr-10 pl-11' : 'pl-10 pr-11'} py-3 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all`}
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className={`absolute ${isAr ? 'left-3' : 'right-3'} top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors`}
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Remember Me (Login only) */}
                            {mode === 'login' && (
                                <div className="flex items-center justify-between">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={rememberMe}
                                            onChange={(e) => setRememberMe(e.target.checked)}
                                            className="w-4 h-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                                        />
                                        <span className="text-sm text-gray-600 dark:text-gray-400">{isAr ? 'تذكرني' : 'Remember me'}</span>
                                    </label>
                                    <button
                                        type="button"
                                        onClick={() => handleModeChange('forgot')}
                                        className="text-sm text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium"
                                    >
                                        {isAr ? 'نسيت كلمة المرور؟' : 'Forgot Password?'}
                                    </button>
                                </div>
                            )}

                            {/* Terms Agreement (Register only) */}
                            {mode === 'register' && (
                                <label className="flex items-start gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={agreeTerms}
                                        onChange={(e) => setAgreeTerms(e.target.checked)}
                                        className="w-4 h-4 mt-0.5 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                                        required
                                    />
                                    <span className="text-sm text-gray-600 dark:text-gray-400">
                                        {isAr ? 'أوافق على الشروط والأحكام وسياسة الخصوصية' : 'I agree to the Terms & Conditions and Privacy Policy'}
                                    </span>
                                </label>
                            )}

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isLoading || (mode === 'register' && !agreeTerms)}
                                className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-violet-600 text-white font-semibold rounded-xl hover:from-purple-500 hover:to-violet-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg shadow-purple-500/25 flex items-center justify-center gap-2"
                            >
                                {isLoading ? (
                                    <Loader2 className="animate-spin" size={20} />
                                ) : (
                                    <>
                                        {mode === 'login' && (isAr ? 'تسجيل الدخول' : 'Sign In')}
                                        {mode === 'register' && (isAr ? 'إنشاء حساب' : 'Create Account')}
                                        {mode === 'forgot' && (isAr ? 'إرسال رابط الاستعادة' : 'Send Reset Link')}
                                        <ArrowRight size={18} />
                                    </>
                                )}
                            </button>
                        </form>

                        {/* Social Login (Login mode only) */}
                        {mode === 'login' && (
                            <div className="mt-8">
                                <div className="relative">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-gray-200 dark:border-slate-700" />
                                    </div>
                                    <div className="relative flex justify-center text-sm">
                                        <span className="px-4 bg-white dark:bg-slate-900 text-gray-500">{isAr ? 'أو سجل الدخول بـ' : 'Or continue with'}</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-3 mt-6">
                                    <button
                                        onClick={() => handleSocialLogin('google')}
                                        disabled={isLoading}
                                        className="flex items-center justify-center gap-2 py-3 px-4 border border-gray-200 dark:border-slate-700 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors disabled:opacity-50"
                                    >
                                        <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
                                    </button>
                                    <button
                                        onClick={() => handleSocialLogin('facebook')}
                                        disabled={isLoading}
                                        className="flex items-center justify-center gap-2 py-3 px-4 border border-gray-200 dark:border-slate-700 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors disabled:opacity-50"
                                    >
                                        <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                                    </button>
                                    <button
                                        onClick={() => handleSocialLogin('apple')}
                                        disabled={isLoading}
                                        className="flex items-center justify-center gap-2 py-3 px-4 border border-gray-200 dark:border-slate-700 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors disabled:opacity-50 bg-black text-white"
                                    >
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.05 20.28c-.98.95-2.05.88-3.08.35-1.09-.56-2.09-.48-3.24 0-1.44.62-2.54.44-3.29-.96C5.26 15.03 4.37 9.27 7.2 5.63c1.22-1.56 3.1-1.93 4.85-.73 1.27.87 2.42.91 3.69 0 1.89-1.31 3.45-.67 4.39.97.94 1.64 1.02 3.49.08 5.19-.72 1.28-1.61 2.38-3.16 3.22zM15.07 4.52c.09 1.86-1.4 3.46-3.21 3.58-1.76.12-3.34-1.33-3.51-3.13-.17-1.83 1.41-3.55 3.26-3.64 1.91-.1 3.38 1.36 3.46 3.19z" /></svg>
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Back to Login link */}
                        {mode !== 'login' && (
                            <p className="mt-6 text-center text-sm text-gray-500">
                                {mode === 'forgot' ? (
                                    <>
                                        {isAr ? 'تذكرت كلمة المرور؟' : 'Remembered your password?'}{' '}
                                        <button onClick={() => handleModeChange('login')} className="text-purple-600 dark:text-purple-400 hover:underline font-medium">
                                            {isAr ? 'تسجيل الدخول' : 'Sign In'}
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        {isAr ? 'لديك حساب بالفعل؟' : 'Already have an account?'}{' '}
                                        <button onClick={() => handleModeChange('login')} className="text-purple-600 dark:text-purple-400 hover:underline font-medium">
                                            {isAr ? 'تسجيل الدخول' : 'Sign In'}
                                        </button>
                                    </>
                                )}
                            </p>
                        )}

                        {/* Keycloak Branding */}
                        <div className="mt-8 pt-6 border-t border-gray-100 dark:border-slate-800 flex items-center justify-center gap-2 text-xs text-gray-400">
                            <Shield size={14} />
                            <span>{isAr ? 'بدعم من Keycloak' : 'Powered by Keycloak-style Auth'}</span>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Auth;

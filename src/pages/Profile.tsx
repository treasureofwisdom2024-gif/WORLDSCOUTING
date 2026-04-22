import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
    User, Mail, Calendar, MapPin, Shield, Award, Activity,
    Edit3, LogOut, Lock, Smartphone, Monitor, ChevronDown,
    Trophy, Star, TreePine, Tent, Heart, Settings, Globe
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

const Profile = () => {
    const { i18n } = useTranslation();
    const isAr = i18n.language === 'ar';
    const { user, logout, updateProfile } = useAuth();
    const [isEditingName, setIsEditingName] = useState(false);
    const [editName, setEditName] = useState(user?.name || '');
    const [showSessions, setShowSessions] = useState(false);

    if (!user) return null;

    const handleSaveName = () => {
        updateProfile({ name: editName });
        setIsEditingName(false);
    };

    const getActivityIcon = (type: string) => {
        switch (type) {
            case 'achievement': return <Trophy size={16} className="text-amber-400" />;
            case 'event': return <Calendar size={16} className="text-blue-400" />;
            case 'badge': return <Award size={16} className="text-purple-400" />;
            case 'award': return <Star size={16} className="text-yellow-400" />;
            default: return <Activity size={16} className="text-gray-400" />;
        }
    };

    const completedAchievements = user.achievements.filter(a => a.progress === 100).length;
    const totalProgress = Math.round(user.achievements.reduce((sum, a) => sum + a.progress, 0) / user.achievements.length);

    return (
        <div className="min-h-screen pt-20 bg-slate-950">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative rounded-3xl overflow-hidden mb-8"
                >
                    {/* Banner */}
                    <div className="h-40 bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 relative">
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />
                        <div className="absolute inset-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M30 0L30 60M0 30L60 30\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
                    </div>

                    {/* Profile Info */}
                    <div className="px-6 pb-6 relative">
                        {/* Avatar */}
                        <div className="-mt-16 flex items-end gap-5">
                            <div className="relative">
                                <img
                                    src={user.avatar || '/images/avatar.jpg'}
                                    alt={user.name}
                                    className="w-28 h-28 rounded-2xl object-cover border-4 border-slate-900 shadow-xl"
                                />
                                <div className="absolute -bottom-1 -end-1 w-7 h-7 bg-green-500 rounded-lg border-2 border-slate-900 flex items-center justify-center">
                                    <Shield size={14} className="text-white" />
                                </div>
                            </div>

                            <div className="flex-1 pb-2">
                                <div className="flex items-center gap-3 mb-1">
                                    {isEditingName ? (
                                        <div className="flex gap-2">
                                            <input
                                                type="text"
                                                value={editName}
                                                onChange={(e) => setEditName(e.target.value)}
                                                className={`px-3 py-1.5 bg-slate-800 border border-purple-500/50 rounded-lg text-white text-lg font-bold focus:outline-none ${isAr ? 'font-cairo' : 'font-inter'}`}
                                            />
                                            <button onClick={handleSaveName} className="p-1.5 bg-green-500 text-white rounded-lg hover:bg-green-400">
                                                ✓
                                            </button>
                                        </div>
                                    ) : (
                                        <>
                                            <h1 className={`text-2xl font-bold text-white ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                                {user.name}
                                            </h1>
                                            <button onClick={() => { setIsEditingName(true); setEditName(user.name); }} className="p-1.5 text-gray-400 hover:text-purple-400 transition-colors">
                                                <Edit3 size={16} />
                                            </button>
                                        </>
                                    )}
                                </div>
                                <p className="text-gray-400 flex items-center gap-2">
                                    <Mail size={14} />
                                    {user.email}
                                </p>
                            </div>

                            <button
                                onClick={logout}
                                className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-400 rounded-xl hover:bg-red-500/20 transition-colors text-sm font-medium"
                            >
                                <LogOut size={16} />
                                {isAr ? 'تسجيل الخروج' : 'Sign Out'}
                            </button>
                        </div>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column - Account Info */}
                    <div className="space-y-6">
                        {/* Account Information */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/10 rounded-2xl p-6"
                        >
                            <h3 className={`text-lg font-semibold text-white mb-4 flex items-center gap-2 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                <User size={18} className="text-purple-400" />
                                {isAr ? 'معلومات الحساب' : 'Account Information'}
                            </h3>
                            <div className="space-y-4">
                                {[
                                    { icon: User, label: isAr ? 'الاسم' : 'Name', value: user.name },
                                    { icon: Mail, label: isAr ? 'البريد الإلكتروني' : 'Email', value: user.email },
                                    { icon: Calendar, label: isAr ? 'تاريخ الانضمام' : 'Join Date', value: new Date(user.joinDate).toLocaleDateString(isAr ? 'ar-SA' : 'en-US') },
                                    { icon: Shield, label: isAr ? 'الحالة' : 'Status', value: isAr ? user.status : user.statusEn, badge: 'bg-green-500/20 text-green-300' },
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-start gap-3">
                                        <item.icon size={18} className="text-gray-400 mt-0.5" />
                                        <div>
                                            <p className="text-xs text-gray-500">{item.label}</p>
                                            <p className={`text-white font-medium ${item.badge ? `${item.badge} px-2 py-0.5 rounded-md inline-block text-xs` : ''}`}>
                                                {item.value}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Scout Profile */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/10 rounded-2xl p-6"
                        >
                            <h3 className={`text-lg font-semibold text-white mb-4 flex items-center gap-2 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                <TreePine size={18} className="text-green-400" />
                                {isAr ? 'الملف الكشفي' : 'Scout Profile'}
                            </h3>
                            <div className="space-y-4">
                                {[
                                    { icon: Award, label: isAr ? 'الرتبة' : 'Rank', value: isAr ? (user.rank || '-') : (user.rankEn || '-') },
                                    { icon: Tent, label: isAr ? 'الفريق' : 'Troop', value: isAr ? (user.troop || '-') : (user.troopEn || '-') },
                                    { icon: MapPin, label: isAr ? 'المنظمة' : 'Organization', value: isAr ? (user.organization || '-') : (user.organizationEn || '-') },
                                    { icon: Globe, label: isAr ? 'الإقليم' : 'Region', value: isAr ? (user.region || '-') : (user.regionEn || '-') },
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-start gap-3">
                                        <item.icon size={18} className="text-gray-400 mt-0.5" />
                                        <div>
                                            <p className="text-xs text-gray-500">{item.label}</p>
                                            <p className="text-white font-medium">{item.value}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Middle Column - Achievements & Activity */}
                    <div className="space-y-6">
                        {/* Achievements */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.15 }}
                            className="bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/10 rounded-2xl p-6"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <h3 className={`text-lg font-semibold text-white flex items-center gap-2 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                    <Trophy size={18} className="text-amber-400" />
                                    {isAr ? 'الإنجازات' : 'Achievements'}
                                </h3>
                                <span className="text-sm text-purple-400 font-medium">{completedAchievements}/{user.achievements.length}</span>
                            </div>

                            {/* Progress Bar */}
                            <div className="mb-5">
                                <div className="flex justify-between text-xs text-gray-400 mb-1">
                                    <span>{isAr ? 'التقدم الكلي' : 'Overall Progress'}</span>
                                    <span>{totalProgress}%</span>
                                </div>
                                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${totalProgress}%` }}
                                        transition={{ duration: 1, delay: 0.5 }}
                                        className="h-full bg-gradient-to-r from-purple-500 to-violet-500 rounded-full"
                                    />
                                </div>
                            </div>

                            {/* Achievement Badges Grid */}
                            <div className="grid grid-cols-4 gap-3">
                                {user.achievements.map((achievement) => (
                                    <div
                                        key={achievement.id}
                                        className={`group relative p-3 rounded-xl text-center transition-all ${achievement.progress === 100
                                                ? 'bg-gradient-to-br from-amber-500/20 to-orange-500/10 border border-amber-500/20'
                                                : 'bg-white/5 border border-white/10'
                                            }`}
                                    >
                                        <span className="text-2xl block mb-1">{achievement.icon}</span>
                                        <span className={`text-[10px] leading-tight block ${achievement.progress === 100 ? 'text-amber-300' : 'text-gray-400'
                                            }`}>
                                            {isAr ? achievement.name : achievement.nameEn}
                                        </span>
                                        {achievement.progress === 100 && (
                                            <CheckCircle className="absolute top-1 end-1 text-green-400" size={12} />
                                        )}
                                        {achievement.progress < 100 && (
                                            <div className="mt-1.5 h-1 bg-slate-700 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-purple-500 rounded-full"
                                                    style={{ width: `${achievement.progress}%` }}
                                                />
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Recent Activity */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.25 }}
                            className="bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/10 rounded-2xl p-6"
                        >
                            <h3 className={`text-lg font-semibold text-white mb-4 flex items-center gap-2 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                <Activity size={18} className="text-blue-400" />
                                {isAr ? 'النشاط الأخير' : 'Recent Activity'}
                            </h3>
                            <div className="space-y-3">
                                {user.activities.map((activity) => (
                                    <div
                                        key={activity.id}
                                        className="flex items-start gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                                    >
                                        <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0">
                                            {getActivityIcon(activity.type)}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-white text-sm">{isAr ? activity.title : activity.titleEn}</p>
                                            <p className="text-gray-500 text-xs">{new Date(activity.date).toLocaleDateString(isAr ? 'ar-SA' : 'en-US')}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column - Security */}
                    <div className="space-y-6">
                        {/* Security Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/10 rounded-2xl p-6"
                        >
                            <h3 className={`text-lg font-semibold text-white mb-4 flex items-center gap-2 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                <Lock size={18} className="text-red-400" />
                                {isAr ? 'الأمان والحماية' : 'Security'}
                            </h3>
                            <div className="space-y-3">
                                <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-start group">
                                    <Lock size={18} className="text-gray-400 group-hover:text-purple-400" />
                                    <div className="flex-1">
                                        <p className="text-white text-sm font-medium">{isAr ? 'تغيير كلمة المرور' : 'Change Password'}</p>
                                        <p className="text-gray-500 text-xs">{isAr ? 'آخر تحديث منذ 30 يوم' : 'Last updated 30 days ago'}</p>
                                    </div>
                                    <ChevronDown size={16} className="text-gray-400" />
                                </button>

                                {/* 2FA Status */}
                                <div className="p-3 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
                                    <div className="flex items-center gap-3">
                                        <Smartphone size={18} className="text-yellow-400" />
                                        <div className="flex-1">
                                            <p className="text-white text-sm font-medium">{isAr ? 'المصادقة الثنائية' : 'Two-Factor Auth'}</p>
                                            <p className="text-yellow-400/80 text-xs">{isAr ? 'غير مفعّل - نوصي بتفعيله' : 'Disabled - We recommend enabling it'}</p>
                                        </div>
                                        <button className="px-3 py-1.5 bg-yellow-500 text-black rounded-lg text-xs font-bold hover:bg-yellow-400 transition-colors">
                                            {isAr ? 'تفعيل' : 'Enable'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Active Sessions */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.35 }}
                            className="bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/10 rounded-2xl p-6"
                        >
                            <h3 className={`text-lg font-semibold text-white mb-4 flex items-center gap-2 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                <Monitor size={18} className="text-blue-400" />
                                {isAr ? 'الجلسات النشطة' : 'Active Sessions'}
                            </h3>
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 p-3 rounded-xl bg-green-500/10 border border-green-500/20">
                                    <Monitor size={18} className="text-green-400" />
                                    <div className="flex-1">
                                        <p className="text-white text-sm font-medium">{isAr ? 'الجلسة الحالية' : 'Current Session'}</p>
                                        <p className="text-green-400/80 text-xs">{window.location.hostname} • {isAr ? 'الآن' : 'Now'}</p>
                                    </div>
                                    <span className="px-2 py-0.5 bg-green-500/20 text-green-300 rounded text-xs">{isAr ? 'نشط' : 'Active'}</span>
                                </div>

                                <button
                                    onClick={() => setShowSessions(!showSessions)}
                                    className="w-full text-center text-sm text-purple-400 hover:text-purple-300 transition-colors py-2"
                                >
                                    {isAr ? 'عرض جميع الجلسات' : 'View all sessions'} →
                                </button>
                            </div>
                        </motion.div>

                        {/* Quick Links */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/10 rounded-2xl p-6"
                        >
                            <h3 className={`text-lg font-semibold text-white mb-4 flex items-center gap-2 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                <Settings size={18} className="text-gray-400" />
                                {isAr ? 'روابط سريعة' : 'Quick Links'}
                            </h3>
                            <div className="space-y-2">
                                {[
                                    { to: '/shop', label: isAr ? 'المتجر الكشفي' : 'Scout Shop' },
                                    { to: '/treehouse', label: isAr ? 'منصة التدريب' : 'Training Platform' },
                                    { to: '/wood-badge', label: isAr ? 'شارة الخشب' : 'Wood Badge' },
                                    { to: '/accessibility', label: isAr ? 'ذوي الهمم' : 'Accessibility' },
                                ].map((link, idx) => (
                                    <Link
                                        key={idx}
                                        to={link.to}
                                        className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors text-gray-300 hover:text-white"
                                    >
                                        <ChevronDown size={14} className={`${isAr ? 'rotate-180' : ''} opacity-50`} />
                                        <span className="text-sm">{link.label}</span>
                                    </Link>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Helper component for check circle
function CheckCircle(props: any) {
    return (
        <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
    );
}

export default Profile;

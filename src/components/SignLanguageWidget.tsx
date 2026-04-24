import { useState, useEffect, useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useAccessibility } from '../contexts/AccessibilityContext';

// ── Word Sign Dictionary ──────────────────────────────────────
const SIGNS: Record<string, { emoji: string; label: string }> = {
    // Scout / Platform
    'الكشافة': { emoji: '🏕️', label: 'كشافة' },
    'كشافة':   { emoji: '🏕️', label: 'كشافة' },
    'الأكاديمية': { emoji: '🎓', label: 'أكاديمية' },
    'المكتبة': { emoji: '📚', label: 'مكتبة' },
    'الأخبار': { emoji: '📰', label: 'أخبار' },
    'أخبار':   { emoji: '📰', label: 'أخبار' },
    'الفيديو': { emoji: '🎬', label: 'فيديو' },
    'فيديو':   { emoji: '🎬', label: 'فيديو' },
    'المتجر':  { emoji: '🛍️', label: 'متجر' },
    'الأحداث': { emoji: '📅', label: 'أحداث' },
    'تدريب':   { emoji: '🏋️', label: 'تدريب' },
    // Greetings
    'مرحباً':  { emoji: '👋', label: 'مرحبا' },
    'أهلاً':   { emoji: '🤝', label: 'أهلا' },
    'شكراً':   { emoji: '🙏', label: 'شكرا' },
    'مع السلامة': { emoji: '👋', label: 'وداع' },
    // Yes/No/Help
    'نعم':     { emoji: '✅', label: 'نعم' },
    'لا':      { emoji: '❌', label: 'لا' },
    'مساعدة':  { emoji: '🆘', label: 'مساعدة' },
    'طوارئ':   { emoji: '🚨', label: 'طوارئ' },
    // Common
    'ماء':     { emoji: '💧', label: 'ماء' },
    'طعام':    { emoji: '🍽️', label: 'طعام' },
    'بيت':     { emoji: '🏠', label: 'بيت' },
    'بحث':     { emoji: '🔍', label: 'بحث' },
    'تسجيل':   { emoji: '🔑', label: 'تسجيل' },
    'دخول':    { emoji: '🔑', label: 'دخول' },
    'خروج':    { emoji: '🚪', label: 'خروج' },
    'إعدادات': { emoji: '⚙️', label: 'إعدادات' },
    'الوضع':   { emoji: '🎛️', label: 'وضع' },
    'القياسي': { emoji: '▶️', label: 'قياسي' },
    'لغة':     { emoji: '🗣️', label: 'لغة' },
    'الإشارة': { emoji: '🤟', label: 'إشارة' },
    'صوتي':    { emoji: '🔊', label: 'صوت' },
    'مرئي':    { emoji: '👁️', label: 'مرئي' },
    'رقمي':    { emoji: '💻', label: 'رقمي' },
    'مدينة':   { emoji: '🏙️', label: 'مدينة' },
    'الفهود':  { emoji: '🐆', label: 'فهود' },
    'العالمية':{ emoji: '🌍', label: 'عالمي' },
    'الرئيسية':{ emoji: '🏠', label: 'رئيسية' },
    'اختر':    { emoji: '👆', label: 'اختر' },
    'تجربة':   { emoji: '✨', label: 'تجربة' },
    'كشفية':   { emoji: '🏕️', label: 'كشفية' },
    'مخصصة':   { emoji: '🎯', label: 'مخصص' },
    'شاملة':   { emoji: '🌐', label: 'شامل' },
    // English
    'scouting':  { emoji: '🏕️', label: 'Scouting' },
    'academy':   { emoji: '🎓', label: 'Academy' },
    'library':   { emoji: '📚', label: 'Library' },
    'news':      { emoji: '📰', label: 'News' },
    'store':     { emoji: '🛍️', label: 'Store' },
    'events':    { emoji: '📅', label: 'Events' },
    'video':     { emoji: '🎬', label: 'Video' },
    'hello':     { emoji: '👋', label: 'Hello' },
    'welcome':   { emoji: '🤝', label: 'Welcome' },
    'thank':     { emoji: '🙏', label: 'Thank you' },
    'yes':       { emoji: '✅', label: 'Yes' },
    'no':        { emoji: '❌', label: 'No' },
    'help':      { emoji: '🆘', label: 'Help' },
    'search':    { emoji: '🔍', label: 'Search' },
    'login':     { emoji: '🔑', label: 'Login' },
    'home':      { emoji: '🏠', label: 'Home' },
    'water':     { emoji: '💧', label: 'Water' },
    'food':      { emoji: '🍽️', label: 'Food' },
    'mode':      { emoji: '🎛️', label: 'Mode' },
    'standard':  { emoji: '▶️', label: 'Standard' },
    'sign':      { emoji: '🤟', label: 'Sign' },
    'language':  { emoji: '🗣️', label: 'Language' },
    'digital':   { emoji: '💻', label: 'Digital' },
    'city':      { emoji: '🏙️', label: 'City' },
};

/** Split sentence into words and look up signs for each */
function translateSentence(text: string): Array<{ word: string; emoji: string; label: string }> {
    // Normalise and split by spaces/punctuation
    const words = text.trim().split(/[\s،,،؛;.،!؟?،]+/).filter(w => w.length > 1);
    const result: Array<{ word: string; emoji: string; label: string }> = [];

    for (const word of words.slice(0, 12)) { // max 12 words in tooltip
        const clean = word.trim();
        if (!clean) continue;
        const lower = clean.toLowerCase();
        let found = SIGNS[clean] || SIGNS[lower] || null;
        // fuzzy: try if any key is substring
        if (!found) {
            for (const [key, val] of Object.entries(SIGNS)) {
                if (lower.includes(key.toLowerCase()) || key.toLowerCase().includes(lower)) {
                    found = val;
                    break;
                }
            }
        }
        result.push(found
            ? { word: clean, emoji: found.emoji, label: found.label }
            : { word: clean, emoji: '🤲', label: clean.slice(0, 6) }
        );
    }
    return result;
}

// ── Professional Hand SVG ────────────────────────────────────
const HandIcon = ({ active }: { active: boolean }) => {
    const fill  = active ? '#bbf7d0' : '#ffffff';
    const shade = active ? '#4ade80' : '#c4b5fd';
    const skin  = active ? '#16a34a' : '#7c3aed';
    return (
        <svg viewBox="0 0 64 72" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-9 h-9">
            <motion.g
                animate={active ? { y: [0, -5, 0], rotate: [0, 3, -3, 0] } : { y: 0, rotate: 0 }}
                transition={{ repeat: active ? Infinity : 0, duration: 1.8, ease: 'easeInOut' }}
            >
                {/* Palm base */}
                <path d="M14 38 Q12 52 18 60 Q26 68 38 66 Q50 64 52 54 Q56 44 54 36 L50 28 L46 36 L44 20 Q44 16 40 16 Q36 16 36 20 L36 28 L34 14 Q34 10 30 10 Q26 10 26 14 L26 28 L24 16 Q24 12 20 12 Q16 12 16 16 L14 38Z"
                      fill={fill} stroke={shade} strokeWidth="1.5" strokeLinejoin="round"/>

                {/* Thumb */}
                <path d="M14 36 Q8 32 8 26 Q8 20 13 20 Q17 20 18 24 L14 38Z"
                      fill={fill} stroke={shade} strokeWidth="1.5" strokeLinejoin="round"/>

                {/* Finger joints / knuckle lines */}
                <line x1="24" y1="28" x2="26" y2="28" stroke={shade} strokeWidth="1" strokeLinecap="round" opacity="0.7"/>
                <line x1="34" y1="28" x2="36" y2="28" stroke={shade} strokeWidth="1" strokeLinecap="round" opacity="0.7"/>
                <line x1="44" y1="28" x2="46" y2="28" stroke={shade} strokeWidth="1" strokeLinecap="round" opacity="0.7"/>
                <line x1="25" y1="20" x2="27" y2="20" stroke={shade} strokeWidth="1" strokeLinecap="round" opacity="0.5"/>
                <line x1="35" y1="18" x2="37" y2="18" stroke={shade} strokeWidth="1" strokeLinecap="round" opacity="0.5"/>
                <line x1="45" y1="20" x2="47" y2="20" stroke={shade} strokeWidth="1" strokeLinecap="round" opacity="0.5"/>

                {/* Finger separations */}
                <line x1="26" y1="28" x2="26" y2="14" stroke={shade} strokeWidth="0.8" strokeLinecap="round" opacity="0.4"/>
                <line x1="36" y1="28" x2="36" y2="10" stroke={shade} strokeWidth="0.8" strokeLinecap="round" opacity="0.4"/>
                <line x1="46" y1="28" x2="46" y2="16" stroke={shade} strokeWidth="0.8" strokeLinecap="round" opacity="0.4"/>

                {/* Highlight sheen on palm */}
                <ellipse cx="32" cy="46" rx="10" ry="8" fill={skin} opacity="0.18"/>
                <ellipse cx="30" cy="36" rx="5" ry="3" fill="white" opacity="0.15" transform="rotate(-20 30 36)"/>
            </motion.g>
        </svg>
    );
};

// ── Main Component ────────────────────────────────────────────
const SignLanguageWidget = () => {
    const { i18n } = useTranslation();
    const isAr = i18n.language === 'ar';
    const { signActive, setSignActive } = useAccessibility();

    const [tooltip, setTooltip] = useState<{
        x: number; y: number;
        sentence: string;
        signs: Array<{ word: string; emoji: string; label: string }>;
    } | null>(null);

    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleMouseOver = useCallback((e: MouseEvent) => {
        if (!signActive) return;
        const target = e.target as HTMLElement;
        const tags = ['P','H1','H2','H3','H4','H5','H6','SPAN','A','LI','LABEL','BUTTON','TD','TH'];
        if (!tags.includes(target.tagName)) return;

        const text = target.innerText?.trim();
        if (!text || text.length < 2) return;

        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
            const signs = translateSentence(text);
            if (!signs.length) return;
            const rect = target.getBoundingClientRect();
            setTooltip({ x: rect.left + rect.width / 2, y: rect.top, sentence: text.slice(0, 60), signs });
        }, 300);
    }, [signActive]);

    const handleMouseOut = useCallback(() => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setTooltip(null);
    }, []);

    useEffect(() => {
        document.addEventListener('mouseover', handleMouseOver);
        document.addEventListener('mouseout', handleMouseOut);
        return () => {
            document.removeEventListener('mouseover', handleMouseOver);
            document.removeEventListener('mouseout', handleMouseOut);
        };
    }, [handleMouseOver, handleMouseOut]);

    return (
        <>
            {/* ── Floating Bubble ── */}
            <motion.button
                onClick={() => { setSignActive(!signActive); setTooltip(null); }}
                whileHover={{ scale: 1.12, y: -3 }}
                whileTap={{ scale: 0.92 }}
                aria-pressed={signActive}
                aria-label={isAr ? 'لغة الإشارة' : 'Sign Language'}
                style={{
                    boxShadow: signActive
                        ? '0 0 0 3px rgba(74,222,128,0.25), 0 12px 40px -8px rgba(22,163,74,0.6), 0 4px 16px rgba(0,0,0,0.5)'
                        : '0 0 0 2px rgba(124,58,237,0.2), 0 12px 40px -8px rgba(124,58,237,0.55), 0 4px 16px rgba(0,0,0,0.5)',
                }}
                className={`
                    fixed bottom-28 ${isAr ? 'left-6 md:left-10' : 'right-6 md:right-10'} z-[200]
                    w-[72px] h-[72px] rounded-[1.8rem] flex flex-col items-center justify-center gap-1
                    border-2 select-none cursor-pointer transition-colors duration-300
                    ${signActive
                        ? 'bg-gradient-to-br from-emerald-400 via-green-500 to-teal-600 border-green-300/50'
                        : 'bg-gradient-to-br from-violet-600 via-purple-700 to-indigo-800 border-purple-400/30'
                    }
                `}
            >
                {/* Inner glow overlay */}
                <div className={`absolute inset-0 rounded-[1.8rem] opacity-40 ${signActive ? 'bg-green-300' : 'bg-purple-300'}`}
                    style={{ filter: 'blur(16px)', transform: 'scale(0.6)' }} />

                <HandIcon active={signActive} />
                <span className="text-white text-[8px] font-black tracking-widest uppercase leading-none relative z-10 drop-shadow">
                    {isAr ? 'إشارة' : 'SIGN'}
                </span>

                {/* Pulse ring when active */}
                {signActive && (
                    <motion.span
                        className="absolute inset-0 rounded-[1.8rem] border-2 border-green-400/60"
                        animate={{ scale: [1, 1.25, 1], opacity: [0.8, 0, 0.8] }}
                        transition={{ repeat: Infinity, duration: 2.2 }}
                    />
                )}
                {signActive && (
                    <motion.span
                        className="absolute inset-0 rounded-[1.8rem] border border-green-300/30"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ repeat: Infinity, duration: 2.2, delay: 0.4 }}
                    />
                )}
            </motion.button>

            {/* ── Status toast ── */}
            <AnimatePresence>
                {signActive && (
                    <motion.div
                        key="toast"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 16 }}
                        className={`fixed bottom-48 ${isAr ? 'left-4 md:left-10' : 'right-4 md:right-10'} z-[199]
                            bg-slate-900/96 backdrop-blur-xl border border-green-500/30
                            rounded-2xl px-4 py-3 shadow-2xl flex items-center gap-3 max-w-[260px]`}
                    >
                        <span className="text-xl">🤟</span>
                        <div className="flex-1">
                            <p className={`text-white text-xs font-bold ${isAr ? 'font-cairo' : ''}`}>
                                {isAr ? 'وضع لغة الإشارة نشط' : 'Sign Language Active'}
                            </p>
                            <p className="text-green-400 text-[10px] mt-0.5">
                                {isAr ? 'مرر فوق أي جملة لترجمتها بالإشارة' : 'Hover over any text to translate'}
                            </p>
                        </div>
                        <button onClick={() => setSignActive(false)} className="p-1 hover:bg-white/10 rounded-lg transition-colors">
                            <X size={13} className="text-gray-400" />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ── Full Sentence Tooltip ── */}
            <AnimatePresence>
                {tooltip && signActive && (
                    <motion.div
                        key={tooltip.sentence}
                        initial={{ opacity: 0, scale: 0.85, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.85, y: 10 }}
                        transition={{ duration: 0.2 }}
                        style={{
                            position: 'fixed',
                            left: Math.min(Math.max(tooltip.x - 160, 8), window.innerWidth - 328),
                            top: Math.max(tooltip.y - 190, 8),
                            zIndex: 9999,
                            pointerEvents: 'none',
                            width: '320px',
                        }}
                        className="bg-slate-900/98 backdrop-blur-xl border border-emerald-500/25 rounded-2xl shadow-2xl shadow-emerald-900/20 overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-emerald-900/30 px-4 py-2.5 flex items-center gap-2 border-b border-white/5">
                            <span className="text-lg">🤟</span>
                            <p className={`text-white text-xs font-bold flex-1 line-clamp-1 ${isAr ? 'font-cairo' : ''}`}>
                                {tooltip.sentence}
                            </p>
                        </div>

                        {/* Word-by-word signs */}
                        <div className="p-3 flex flex-wrap gap-2">
                            {tooltip.signs.map((s, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.7 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.06 }}
                                    className="flex flex-col items-center bg-white/5 border border-white/10 rounded-xl px-2.5 py-2 min-w-[52px]"
                                >
                                    <span className="text-2xl leading-none mb-1">{s.emoji}</span>
                                    <span className={`text-emerald-300 text-[9px] font-bold text-center leading-tight ${isAr ? 'font-cairo' : ''}`}>
                                        {s.label}
                                    </span>
                                    <span className="text-gray-600 text-[8px] text-center leading-tight mt-0.5 line-clamp-1">
                                        {s.word}
                                    </span>
                                </motion.div>
                            ))}
                        </div>

                        {/* Arrow */}
                        <div className="absolute left-1/2 -translate-x-1/2 -bottom-[6px] w-3 h-3 bg-slate-900 border-b border-r border-emerald-500/25 rotate-45" />
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default SignLanguageWidget;

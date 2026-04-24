
import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Hand as HandIcon, User } from 'lucide-react';

// Professional Hand shapes for Sign Language (SVG Paths)
const HAND_SHAPES: Record<string, string> = {
    'default': 'M14 38 Q12 52 18 60 Q26 68 38 66 Q50 64 52 54 Q56 44 54 36 L50 28 L46 36 L44 20 Q44 16 40 16 Q36 16 36 20 L36 28 L34 14 Q34 10 30 10 Q26 10 26 14 L26 28 L24 16 Q24 12 20 12 Q16 12 16 16 L14 38Z',
    'point': 'M14 38 Q12 52 18 60 Q26 68 38 66 Q50 64 52 54 L44 50 L40 40 L36 40 L36 10 Q36 6 32 6 Q28 6 28 10 L28 40 L24 40 L14 38Z',
    'fist': 'M14 38 Q12 52 18 60 Q26 68 38 66 Q50 64 52 54 L48 40 L44 40 L40 40 L36 40 L32 40 L28 40 L24 40 L14 38Z',
    'wave': 'M14 38 Q12 52 18 60 Q26 68 38 66 Q50 64 52 54 L54 30 L50 25 L46 30 L42 20 L38 15 L34 20 L30 14 L26 10 L22 14 L14 38Z',
};

// Character Avatar Face Component
const AssistantFace = ({ mood = 'neutral' }: { mood?: 'neutral' | 'happy' | 'blink' }) => (
    <svg viewBox="0 0 100 120" className="w-32 h-32 drop-shadow-2xl">
        <defs>
            <linearGradient id="skinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef3c7" />
                <stop offset="100%" stopColor="#fde68a" />
            </linearGradient>
            <linearGradient id="hatGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#166534" />
                <stop offset="100%" stopColor="#15803d" />
            </linearGradient>
        </defs>
        {/* Neck */}
        <rect x="42" y="80" width="16" height="20" fill="#fcd34d" />
        {/* Head */}
        <path d="M20 50 Q20 10 50 10 Q80 10 80 50 Q80 90 50 90 Q20 90 20 50" fill="url(#skinGradient)" stroke="#d97706" strokeWidth="1" />
        {/* Ears */}
        <circle cx="18" cy="50" r="5" fill="#fcd34d" />
        <circle cx="82" cy="50" r="5" fill="#fcd34d" />
        {/* Scout Hat */}
        <path d="M15 40 Q50 5 85 40 L80 45 Q50 20 20 45 Z" fill="url(#hatGradient)" />
        <circle cx="50" cy="20" r="4" fill="#fbbf24" />
        {/* Eyes */}
        <motion.g animate={mood === 'blink' ? { scaleY: 0.1 } : { scaleY: 1 }} transition={{ duration: 0.1 }} style={{ originY: "45px" }}>
            <circle cx="35" cy="45" r="3" fill="#1e1b4b" />
            <circle cx="65" cy="45" r="3" fill="#1e1b4b" />
        </motion.g>
        {/* Eyebrows */}
        <path d="M30 38 Q35 35 40 38" fill="none" stroke="#78350f" strokeWidth="1.5" />
        <path d="M60 38 Q65 35 70 38" fill="none" stroke="#78350f" strokeWidth="1.5" />
        {/* Mouth */}
        <motion.path 
            d={mood === 'happy' ? "M35 65 Q50 80 65 65" : "M40 70 Q50 70 60 70"} 
            stroke="#1e1b4b" strokeWidth="2" fill="none" strokeLinecap="round" 
        />
        {/* Blush */}
        <circle cx="30" cy="60" r="4" fill="#f87171" opacity="0.2" />
        <circle cx="70" cy="60" r="4" fill="#f87171" opacity="0.2" />
    </svg>
);

const SignLanguageAvatar = ({ text = '' }) => {
    const { i18n } = useTranslation();
    const isAr = i18n.language === 'ar';
    const [isActive, setIsActive] = useState(false);
    const [mood, setMood] = useState<'neutral' | 'happy' | 'blink'>('neutral');
    const [currentShape, setCurrentShape] = useState('default');
    const [char, setChar] = useState('');

    // Face animation logic
    useEffect(() => {
        const interval = setInterval(() => {
            setMood('blink');
            setTimeout(() => setMood('neutral'), 150);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    // Translation logic
    useEffect(() => {
        if (!isActive || !text) {
            setChar('');
            setCurrentShape('default');
            return;
        }

        let i = 0;
        const process = () => {
            if (i < text.length) {
                const c = text[i];
                setChar(c);
                // Simple mapping for demo
                if (['أ', 'ا', 'إ', 'ل'].includes(c)) setCurrentShape('point');
                else if (['ب', 'ت', 'ث'].includes(c)) setCurrentShape('wave');
                else if (['ج', 'ح', 'خ'].includes(c)) setCurrentShape('fist');
                else setCurrentShape('default');
                
                i++;
                setTimeout(process, 800);
            } else {
                setChar('');
                setCurrentShape('default');
            }
        };
        process();
    }, [isActive, text]);

    return (
        <div className={`fixed bottom-10 ${isAr ? 'left-24 md:left-32' : 'right-24 md:right-32'} z-[110]`}>
            <AnimatePresence>
                {isActive && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 50 }}
                        className="bg-slate-900/90 backdrop-blur-2xl border border-purple-500/30 rounded-[3rem] p-8 shadow-[0_40px_100px_rgba(0,0,0,0.6)] w-80 flex flex-col items-center gap-6"
                    >
                        {/* Header */}
                        <div className="w-full flex justify-between items-center mb-2">
                            <span className="text-purple-400 font-black text-xs uppercase tracking-widest">Sign Assistant</span>
                            <button onClick={() => setIsActive(false)} className="text-gray-500 hover:text-white transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Avatar & Hand Area */}
                        <div className="relative w-48 h-48 bg-purple-500/5 rounded-full flex items-center justify-center border border-white/5">
                            {/* Face */}
                            <AssistantFace mood={mood} />
                            
                            {/* Hand Overlay */}
                            <motion.div 
                                className="absolute -bottom-2 right-0"
                                animate={{ y: [0, -5, 0] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                            >
                                <svg viewBox="0 0 64 72" className="w-24 h-24 drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)]">
                                    <motion.path 
                                        d={HAND_SHAPES[currentShape] || HAND_SHAPES['default']} 
                                        fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5"
                                        initial={false}
                                        animate={{ d: HAND_SHAPES[currentShape] || HAND_SHAPES['default'] }}
                                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                                    />
                                </svg>
                            </motion.div>

                            {/* Current Char Bubble */}
                            <AnimatePresence>
                                {char && (
                                    <motion.div 
                                        initial={{ scale: 0, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        exit={{ scale: 0, opacity: 0 }}
                                        className="absolute -top-2 -left-2 w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-900 font-black text-2xl shadow-xl"
                                    >
                                        {char}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Text Status */}
                        <div className="w-full text-center">
                            <p className="text-gray-400 text-xs mb-1 font-bold">{isAr ? 'يترجم الآن:' : 'Now Translating:'}</p>
                            <p className="text-white text-sm line-clamp-1 opacity-60 italic">{text || '...'}</p>
                        </div>

                        {/* Professional Note */}
                        <div className="bg-purple-500/10 rounded-2xl p-4 w-full border border-purple-500/20">
                            <p className="text-[10px] text-purple-300 text-center leading-relaxed">
                                {isAr 
                                    ? 'هذا المساعد يستخدم الذكاء الاصطناعي لتبسيط الوصول. جارِ تطوير إشارات أكثر دقة.' 
                                    : 'This assistant uses AI to simplify accessibility. More accurate signs are being developed.'}
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Toggle Button */}
            <motion.button
                onClick={() => setIsActive(!isActive)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`
                    fixed bottom-10 ${isAr ? 'left-6 md:left-10' : 'right-6 md:right-10'} z-[110]
                    w-16 h-16 rounded-[1.5rem] flex items-center justify-center border-2
                    transition-all duration-500 shadow-2xl
                    ${isActive 
                        ? 'bg-purple-600 border-white text-white rotate-0' 
                        : 'bg-slate-900 border-white/10 text-purple-400 hover:border-purple-500/50'
                    }
                `}
            >
                {isActive ? <X size={24} /> : <HandIcon size={28} />}
                
                {!isActive && (
                    <motion.div 
                        className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-slate-900"
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                    />
                )}
            </motion.button>
        </div>
    );
};

export default SignLanguageAvatar;

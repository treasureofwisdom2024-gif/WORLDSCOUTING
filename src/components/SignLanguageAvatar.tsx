import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Hand, X } from 'lucide-react';

// Sign Language gestures mapping (simplified visual representation)
const signGestures: Record<string, string> = {
    // Arabic letters to simple gesture descriptions
    'أ': '🤟 Open fist, index pointing up',
    'ب': '🤚 Flat hand, fingers together',
    'ت': '👌 OK sign with thumb',
    'ث': '☝️ Index and middle up',
    'ج': '👎 Thumb between index and middle',
    'ح': '🤏 Fingers curved, palm out',
    'خ': '🖐️ Flat hand, spread fingers',
    'د': '👆 Index finger pointing',
    'ذ': '👇 Index finger down',
    'ر': '🤙 Crossed fingers',
    'ز': '✌️ Victory sign',
    'س': '👋 Wave hand',
    'ش': '🤞 Circle with thumb and index',
    'ص': '🤌 Pinch gesture',
    'ض': '👊 Closed fist',
    'ط': '🖖️ Vulcan salute',
    'ظ': '👍 Thumbs up',
    'ع': '👎 Thumbs down',
    'غ': '👐 Cupped hand',
    'ف': '👌 OK sign',
    'ق': '🤛 Claw shape',
    'ك': '☝️ Two fingers up',
    'ل': '🤜 L shape with thumb and index',
    'م': '🤙 Three fingers',
    'ن': '👆 Two fingers pointing up',
    'ه': '🖐️ Open hand flat',
    'و': '⭕ Circle with thumb and index',
    'ي': '👆 Pinky and index up',
};

interface SignLanguageAvatarProps {
    text?: string;
    position?: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right';
}

const SignLanguageAvatar = ({ text = '', position = 'bottom-right' }: SignLanguageAvatarProps) => {
    const { i18n } = useTranslation();
    const isAr = i18n.language === 'ar';
    const [isActive, setIsActive] = useState(false);
    const [currentGesture, setCurrentGesture] = useState('');
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        if (!isActive || !text) return;

        let charIndex = 0;
        const interval = setInterval(() => {
            if (charIndex < text.length) {
                const char = text[charIndex];
                setCurrentGesture(signGestures[char] || '👋');
                charIndex++;
            } else {
                clearInterval(interval);
            }
        }, 800);

        return () => clearInterval(interval);
    }, [isActive, text]);

    const positionClasses: Record<string, string> = {
        'bottom-left': 'start-4 bottom-4',
        'bottom-right': 'end-4 bottom-4',
        'top-left': 'start-4 top-20',
        'top-right': 'end-4 top-20',
    };

    return (
        <>
            {/* Floating Avatar Button */}
            <motion.button
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                onClick={() => setIsActive(!isActive)}
                className={`fixed ${positionClasses[position]} z-[100] w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-violet-600 shadow-lg shadow-purple-500/30 flex items-center justify-center border-2 border-white/20 hover:scale-110 transition-transform duration-300`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label={isAr ? 'ترجمة لإشارة' : 'Sign Language Translation'}
                role="button"
            >
                <Hand className="text-white" size={28} />

                {/* Pulse animation when hovering */}
                {isHovering && !isActive && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-ping" />
                )}
            </motion.button>

            {/* Translation Panel */}
            <AnimatePresence>
                {(isActive || isHovering) && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        className={`fixed ${position === 'bottom-right' ? 'end-20 bottom-4' : position === 'bottom-left' ? 'start-20 bottom-4' : ''} z-[99] w-80 bg-slate-900/95 backdrop-blur-xl rounded-2xl border border-purple-500/30 shadow-2xl p-5 max-w-sm`}
                    >
                        <div className="flex items-center justify-between mb-3">
                            <h4 className={`text-purple-300 font-semibold flex items-center gap-2 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                <Hand size={18} />
                                {isAr ? 'لغة الإشارة' : 'Sign Language'}
                            </h4>
                            <button
                                onClick={() => setIsActive(false)}
                                className="p-1 hover:bg-white/10 rounded-lg transition-colors"
                            >
                                <X size={16} className="text-gray-400" />
                            </button>
                        </div>

                        {/* Current Gesture Display */}
                        <div className="bg-black/40 rounded-xl p-6 mb-4 min-h-[120px] flex items-center justify-center">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentGesture}
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.5 }}
                                    className="text-center"
                                >
                                    <span className="text-6xl block mb-2">{currentGesture.split(' ')[0]}</span>
                                    <p className="text-gray-400 text-xs mt-2">{currentGesture.split(' ').slice(1).join(' ')}</p>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Text Being Translated */}
                        {text && (
                            <div className="border-t border-white/10 pt-3">
                                <p className="text-gray-400 text-xs mb-2">
                                    {isAr ? 'النص المترجم:' : 'Being translated:'}
                                </p>
                                <p className={`text-white text-sm leading-relaxed line-clamp-3 ${isAr ? 'font-cairo' : 'font-inter'}`}>
                                    {text}
                                </p>
                            </div>
                        )}

                        {!text && (
                            <p className="text-gray-500 text-sm text-center py-4">
                                {isAr ? 'مرر فوق أي نص لترجمته' : 'Hover over any text to translate'}
                            </p>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default SignLanguageAvatar;

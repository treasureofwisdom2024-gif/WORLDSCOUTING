import { useState } from "react";
import { X, Play, Volume2, Maximize2 } from "lucide-react";
import { useAccessibility } from '../contexts/AccessibilityContext';
import logo from '../assets/logo-leopards.png';

interface StealthVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoId: string;
  title: string;
}

const StealthVideoModal = ({ isOpen, onClose, videoId, title }: StealthVideoModalProps) => {
  const { mode } = useAccessibility();
  const isSignMode = mode === 'sign';
  const [showPip, setShowPip] = useState(true);

  if (!isOpen) return null;

  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?modestbranding=1&rel=0&showinfo=0&controls=1&disablekb=0&fs=0&iv_load_policy=3&playsinline=1&origin=${window.location.origin}`;

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center p-4 md:p-8">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-foreground/90 backdrop-blur-xl" onClick={onClose} />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-5xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Play size={18} className="text-primary-foreground mr-[-2px]" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-primary-foreground text-sm md:text-base">{title}</h3>
              <p className="text-primary-foreground/40 text-xs">مدينة الفهود الكشفية — مشغّل داخلي</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* Sign Language PiP Toggle */}
            {isSignMode && (
              <button
                onClick={() => setShowPip(!showPip)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                  showPip
                    ? "bg-secondary text-secondary-foreground"
                    : "bg-primary-foreground/10 text-primary-foreground/60 hover:bg-primary-foreground/20"
                }`}
              >
                <img src={logo} alt="" className="w-5 h-5 rounded-full object-cover" />
                {showPip ? "إخفاء المترجمة" : "إظهار المترجمة"}
              </button>
            )}
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
            >
              <X size={20} className="text-primary-foreground" />
            </button>
          </div>
        </div>

        {/* Video container */}
        <div className="relative aspect-video rounded-2xl overflow-hidden bg-foreground shadow-2xl">
          {/* Overlay to block YouTube logo click */}
          <div className="absolute top-0 left-0 right-0 h-14 z-10" />
          <div className="absolute bottom-0 left-0 right-0 h-10 z-10 pointer-events-none" />
          <div className="absolute top-0 right-0 w-32 h-14 z-10" />

          <iframe
            src={embedUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            className="w-full h-full"
            style={{ border: "none" }}
            referrerPolicy="no-referrer"
          />

          {/* Hijabi Scout Avatar PiP Overlay */}
          {isSignMode && showPip && (
            <div className="absolute bottom-14 end-4 z-20 w-28 h-28 md:w-36 md:h-36 rounded-2xl overflow-hidden border-2 border-secondary shadow-2xl bg-card animate-fade-in">
              <div className="absolute top-0 inset-x-0 bg-gradient-to-b from-primary/80 to-transparent h-6 flex items-center justify-center">
                <span className="text-[8px] text-primary-foreground font-bold">مترجمة الإشارة</span>
              </div>
              <img
                src={logo}
                alt="مترجمة لغة الإشارة الكشفية"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 h-5 bg-gradient-to-t from-primary/60 to-transparent flex items-end justify-center pb-0.5">
                <span className="text-[7px] text-secondary font-bold animate-pulse">● مباشر</span>
              </div>
            </div>
          )}
        </div>

        {/* Custom bottom bar */}
        <div className="mt-3 flex items-center justify-between">
          <p className="text-primary-foreground/30 text-xs">
            © مدينة الفهود الكشفية — جميع الحقوق محفوظة
          </p>
          <div className="flex items-center gap-2">
            <Volume2 size={14} className="text-primary-foreground/40" />
            <Maximize2 size={14} className="text-primary-foreground/40" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StealthVideoModal;


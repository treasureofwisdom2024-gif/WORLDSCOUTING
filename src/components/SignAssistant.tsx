import { useState, useEffect } from "react";
import signGirlAvatar from '../assets/sign-girl-avatar.png';
import { X, HandMetal } from "lucide-react";

interface SignAssistantProps {
  message?: string;
  isRTL?: boolean;
}

const SignAssistant = ({ message, isRTL = true }: SignAssistantProps) => {
  const [isVisible, setIsVisible]   = useState(true);
  const [isHovered, setIsHovered]   = useState(false);
  const [isSigning, setIsSigning]   = useState(false);
  const [signPhase, setSignPhase]   = useState(0); // 0=idle 1=signing 2=rest

  // ── Auto-cycle signing phases ──────────────────────────────────────
  useEffect(() => {
    const phase1 = setTimeout(() => setSignPhase(1), 1200);   // start signing
    const phase2 = setTimeout(() => setSignPhase(2), 3800);   // rest
    const phase3 = setTimeout(() => setSignPhase(0), 5200);   // idle
    return () => { clearTimeout(phase1); clearTimeout(phase2); clearTimeout(phase3); };
  }, []);

  useEffect(() => {
    if (signPhase === 0) {
      const t = setTimeout(() => setSignPhase(1), 3000);
      return () => clearTimeout(t);
    }
    if (signPhase === 1) {
      setIsSigning(true);
      const t = setTimeout(() => setSignPhase(2), 2600);
      return () => clearTimeout(t);
    }
    if (signPhase === 2) {
      setIsSigning(false);
      const t = setTimeout(() => setSignPhase(0), 1800);
      return () => clearTimeout(t);
    }
  }, [signPhase]);

  if (!isVisible) return null;

  // Determine which animation class to apply to the avatar image
  const avatarAnim = isHovered
    ? "animate-sign-wave"
    : isSigning
    ? "animate-sign-hand"
    : "animate-sign-idle";

  return (
    <div
      className={`fixed bottom-12 ${isRTL ? "right-12" : "left-12"} z-[100] flex flex-col items-center gap-3 group select-none`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* ── Speech Bubble ─────────────────────────────────────────── */}
      {message && (
        <div
          className={`
            bg-white/95 backdrop-blur-xl text-primary px-5 py-3 rounded-[1.5rem]
            shadow-2xl border border-primary/20 font-black text-sm whitespace-nowrap
            animate-in fade-in zoom-in duration-500 relative
            ${isRTL ? "origin-bottom-right" : "origin-bottom-left"}
          `}
        >
          <div className="flex items-center gap-2">
            <HandMetal size={14} className="text-primary animate-sign-hand shrink-0" />
            {message}
          </div>
          {/* Tail */}
          <div
            className={`absolute -bottom-[9px] ${isRTL ? "right-8" : "left-8"} w-4 h-4
              bg-white border-b border-r border-primary/20 rotate-45 shadow-md`}
          />
        </div>
      )}

      {/* ── Close Button ─────────────────────────────────────────── */}
      <button
        onClick={() => setIsVisible(false)}
        className="absolute -top-2 -right-2 bg-white/80 backdrop-blur-md p-1.5 rounded-full
          shadow-lg border border-border opacity-0 group-hover:opacity-100 transition-opacity z-[110]"
        aria-label="Close sign assistant"
      >
        <X size={14} className="text-muted-foreground" />
      </button>

      {/* ── Avatar Container ──────────────────────────────────────── */}
      <div className="relative flex flex-col items-center cursor-pointer">

        {/* Outer pulse ring — visible only while actively signing */}
        <span
          className={`
            absolute inset-0 rounded-full pointer-events-none transition-opacity duration-700
            ${isSigning || isHovered ? "animate-sign-pulse opacity-100" : "opacity-0"}
          `}
          style={{
            background: "radial-gradient(circle, rgba(91,33,182,0.12) 0%, transparent 70%)",
          }}
        />

        {/* Second glow layer */}
        <div
          className={`
            absolute inset-0 rounded-full blur-2xl -z-10 transition-opacity duration-700
            bg-primary/25
            ${isHovered || isSigning ? "opacity-100" : "opacity-40"}
          `}
        />

        {/* Avatar image */}
        <img
          src={signGirlAvatar}
          alt="مساعد لغة الإشارة"
          draggable={false}
          className={`
            relative z-10
            w-28 h-28 md:w-36 md:h-36
            object-contain drop-shadow-[0_8px_32px_rgba(91,33,182,0.45)]
            transition-all duration-300
            ${avatarAnim}
          `}
        />

        {/* Status dot */}
        <span
          className={`
            absolute bottom-1 right-1 z-20 w-3.5 h-3.5 rounded-full border-2 border-white shadow
            transition-colors duration-500
            ${isSigning ? "bg-emerald-400 animate-pulse" : "bg-primary/60"}
          `}
        />

        {/* Label chip */}
        <div
          className={`
            mt-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest
            bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm
            transition-all duration-500
            ${isHovered ? "opacity-100 translate-y-0" : "opacity-60 translate-y-1"}
          `}
        >
          {isRTL ? "مترجم لغة الإشارة" : "Sign Interpreter"}
        </div>
      </div>
    </div>
  );
};

export default SignAssistant;

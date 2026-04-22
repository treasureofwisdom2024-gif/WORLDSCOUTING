import { useEffect, useState } from "react";
import { useAuth } from '../hooks/useAuth';

const ContentFortress = () => {
  const { user } = useAuth();
  const [blurred, setBlurred] = useState(false);

  useEffect(() => {
    // Disable right-click
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    // Disable keyboard shortcuts (F12, Ctrl+C/V/S/U, Ctrl+Shift+I/J/C)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "F12") {
        e.preventDefault();
        return;
      }
      if (e.key === "PrintScreen") {
        setBlurred(true);
        setTimeout(() => setBlurred(false), 3000);
        return;
      }
      if (e.ctrlKey || e.metaKey) {
        const blocked = ["c", "v", "s", "u", "p"];
        if (blocked.includes(e.key.toLowerCase())) {
          e.preventDefault();
          return;
        }
        if (e.shiftKey && ["i", "j", "c"].includes(e.key.toLowerCase())) {
          e.preventDefault();
          return;
        }
      }
    };

    // Disable image dragging
    const handleDragStart = (e: DragEvent) => {
      if (e.target instanceof HTMLImageElement) {
        e.preventDefault();
      }
    };

    // Focus observer - blur content when window loses focus
    const handleBlur = () => {
      setBlurred(true);
    };
    const handleFocus = () => {
      // Small delay to prevent flicker
      setTimeout(() => setBlurred(false), 500);
    };

    // Visibility change (tab switch, Win+D, etc.)
    const handleVisibility = () => {
      if (document.hidden) {
        setBlurred(true);
      } else {
        setTimeout(() => setBlurred(false), 500);
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("dragstart", handleDragStart);
    window.addEventListener("blur", handleBlur);
    window.addEventListener("focus", handleFocus);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("dragstart", handleDragStart);
      window.removeEventListener("blur", handleBlur);
      window.removeEventListener("focus", handleFocus);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <>
      {/* Blur overlay when focus is lost */}
      {blurred && (
        <div className="fixed inset-0 z-[9999] bg-foreground/90 backdrop-blur-3xl flex items-center justify-center transition-all duration-300">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto">
              <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <p className="text-primary-foreground font-heading font-bold text-lg">
              المحتوى محمي
            </p>
            <p className="text-primary-foreground/60 text-sm">
              عُد إلى النافذة لاستعادة العرض
            </p>
          </div>
        </div>
      )}

      {/* Dynamic watermark */}
      {user && (
        <div
          className="fixed inset-0 z-[100] pointer-events-none select-none"
          aria-hidden="true"
          style={{
            background: `repeating-linear-gradient(
              -45deg,
              transparent,
              transparent 200px,
              rgba(0,0,0,0.015) 200px,
              rgba(0,0,0,0.015) 201px
            )`,
          }}
        >
          <div className="w-full h-full flex flex-wrap items-center justify-center gap-40 overflow-hidden opacity-[0.04] moving-watermark">
            {Array.from({ length: 20 }).map((_, i) => (
              <span
                key={i}
                className="text-foreground font-heading font-bold text-sm whitespace-nowrap transform -rotate-45"
                style={{ userSelect: "none" }}
              >
                {user.id.slice(0, 8)} • {user.email?.split("@")[0]}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Global CSS for text selection and image protection */}
      <style>{`
        body {
          -webkit-user-select: none;
          -moz-user-select: none;
          -ms-user-select: none;
          user-select: none;
        }
        input, textarea, [contenteditable="true"] {
          -webkit-user-select: text;
          -moz-user-select: text;
          -ms-user-select: text;
          user-select: text;
        }
        img {
          -webkit-user-drag: none;
          -khtml-user-drag: none;
          -moz-user-drag: none;
          -o-user-drag: none;
          user-drag: none;
          pointer-events: auto;
        }
        @keyframes move-watermark {
          0% { transform: translate(-10%, -10%) rotate(-45deg); }
          50% { transform: translate(10%, 10%) rotate(-45deg); }
          100% { transform: translate(-10%, -10%) rotate(-45deg); }
        }
        .moving-watermark {
          animation: move-watermark 20s linear infinite;
        }
      `}</style>
    </>
  );
};

export default ContentFortress;

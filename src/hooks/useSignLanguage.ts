import { useAccessibility } from '../contexts/AccessibilityContext';

export function useSignLanguage() {
  const { isSignMode, setSignVideo } = useAccessibility();

  const getSignProps = (signKey: string) => {
    // We bind 'data-sign' to the element so the global hover engine in
    // AccessibilityContext detects it automatically. We also provide a click fallback
    // for direct integrations.
    if (!isSignMode) return {};
    
    return {
      "data-sign": signKey,
      onClick: () => {
        // Fallback for click events if we are explicitly clicking interactive elements
        // The global engine usually takes care of hover, but click adds extra layer of feedback
        // Just setting it here.
        setSignVideo(null); // Force sync
        setTimeout(() => setSignVideo(signKey), 50);
      }
    };
  };

  return { getSignProps, isSignMode };
}

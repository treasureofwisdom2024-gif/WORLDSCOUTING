import { useCallback, useRef } from "react";
import { useAccessibility } from '../contexts/AccessibilityContext';
import { useTranslation } from "react-i18next";
import { languages } from '../i18n/config';

export const useVoiceAssist = () => {
  const { mode } = useAccessibility();
  const isAudioMode = mode === 'audio';
  const { i18n } = useTranslation();
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const currentLang = languages.find((l) => l.code === i18n.language);
  const voiceLang = currentLang?.voice || "ar-SA";

  const speak = useCallback(
    (text: string) => {
      if (!isAudioMode || !text || !("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      utt.lang = voiceLang;
      utt.rate = 1;
      utt.pitch = 1;
      utteranceRef.current = utt;
      window.speechSynthesis.speak(utt);
    },
    [isAudioMode, voiceLang]
  );

  const stop = useCallback(() => {
    window.speechSynthesis.cancel();
  }, []);

  const hoverProps = useCallback(
    (text: string) => ({
      onMouseEnter: () => speak(text),
      onMouseLeave: () => stop(),
      onFocus: () => speak(text),
      onBlur: () => stop(),
    }),
    [speak, stop]
  );

  return { speak, stop, hoverProps, isAudioMode };
};

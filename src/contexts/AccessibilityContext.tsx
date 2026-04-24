import React, { createContext, useContext, useState, useEffect } from 'react';

export type AccessMode = 'standard' | 'sign' | 'audio';

interface AccessibilityContextType {
  mode: AccessMode;
  setMode: (mode: AccessMode) => void;
  fontSize: number;
  setFontSize: (size: number) => void;
  signActive: boolean;
  setSignActive: (v: boolean) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setModeInternal] = useState<AccessMode>(() => {
    const saved = localStorage.getItem('scout_access_mode') as AccessMode;
    // guard against old 'motor' value persisted in localStorage
    if (!saved || saved === ('motor' as any)) return 'standard';
    return saved;
  });

  const [signActive, setSignActive] = useState(() => mode === 'sign');

  const [fontSize, setFontSize] = useState(() => {
    const saved = localStorage.getItem('scout_font_size');
    return saved ? parseInt(saved) : 16;
  });

  const setMode = (newMode: AccessMode) => {
    setModeInternal(newMode);
    // auto-activate sign language widget when sign mode selected
    setSignActive(newMode === 'sign');
  };

  useEffect(() => {
    localStorage.setItem('scout_access_mode', mode);
    document.documentElement.setAttribute('data-access-mode', mode);
  }, [mode]);

  useEffect(() => {
    localStorage.setItem('scout_font_size', fontSize.toString());
    document.documentElement.style.fontSize = `${fontSize}px`;
  }, [fontSize]);

  return (
    <AccessibilityContext.Provider value={{ mode, setMode, fontSize, setFontSize, signActive, setSignActive }}>
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};
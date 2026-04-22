import React, { createContext, useContext, useState, useEffect } from 'react';

export type AccessMode = 'standard' | 'sign' | 'audio' | 'motor';

interface AccessibilityContextType {
  mode: AccessMode;
  setMode: (mode: AccessMode) => void;
  fontSize: number;
  setFontSize: (size: number) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<AccessMode>(() => {
    const saved = localStorage.getItem('scout_access_mode');
    return (saved as AccessMode) || 'standard';
  });

  const [fontSize, setFontSize] = useState(() => {
    const saved = localStorage.getItem('scout_font_size');
    return saved ? parseInt(saved) : 16;
  });

  useEffect(() => {
    localStorage.setItem('scout_access_mode', mode);
    // Apply global classes or logic based on mode if needed
    document.documentElement.setAttribute('data-access-mode', mode);
  }, [mode]);

  useEffect(() => {
    localStorage.setItem('scout_font_size', fontSize.toString());
    document.documentElement.style.fontSize = `${fontSize}px`;
  }, [fontSize]);

  return (
    <AccessibilityContext.Provider value={{ mode, setMode, fontSize, setFontSize }}>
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
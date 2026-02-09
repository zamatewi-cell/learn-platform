import React, { createContext, useContext, useState, useEffect } from 'react';

export type FontStyle = 'modern' | 'traditional' | 'handwritten';

interface ThemeContextType {
  fontStyle: FontStyle;
  setFontStyle: (style: FontStyle) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [fontStyle, setFontStyle] = useState<FontStyle>(() => {
    const saved = localStorage.getItem('fontStyle') as FontStyle;
    if (saved) return saved;
    
    // Random assignment for A/B testing: 33% chance for each
    const groups: FontStyle[] = ['modern', 'traditional', 'handwritten'];
    const assigned = groups[Math.floor(Math.random() * groups.length)];
    console.log(`[A/B Test] Assigned font group: ${assigned}`);
    return assigned;
  });

  useEffect(() => {
    localStorage.setItem('fontStyle', fontStyle);
    // Apply font class to body or html
    const root = document.documentElement;
    root.classList.remove('font-modern', 'font-traditional', 'font-handwritten');
    root.classList.add(`font-${fontStyle}`);
  }, [fontStyle]);

  return (
    <ThemeContext.Provider value={{ fontStyle, setFontStyle }}>
      {children}
    </ThemeContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

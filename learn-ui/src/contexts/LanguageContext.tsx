import React, { createContext, useContext, useState } from 'react';
import { zhCN } from '../locales/zh-CN';

type Dictionary = Record<string, string>;

interface LanguageContextType {
  t: (key: string) => string;
  updateDictionary: (newTerms: Dictionary) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [dictionary, setDictionary] = useState<Dictionary>(zhCN);

  const t = (key: string) => {
    return dictionary[key] || key;
  };

  const updateDictionary = (newTerms: Dictionary) => {
    setDictionary(prev => ({ ...prev, ...newTerms }));
  };

  return (
    <LanguageContext.Provider value={{ t, updateDictionary }}>
      {children}
    </LanguageContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

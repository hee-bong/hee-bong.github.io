import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Language, translations, TranslationKey } from '../heebong';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationKey;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

/**
 * 영어와 프랑스어 번역이 끝날 때까지 언어 버튼을 숨기고 한국어로 보여 줍니다.
 * 저장된 언어 설정(localStorage의 language)은 지우지 않으니, true로 바꾸면 예전처럼 동작합니다.
 */
export const LANGUAGE_SWITCH_ENABLED = false;

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    // 로컬 스토리지에서 언어 설정 불러오기
    if (!LANGUAGE_SWITCH_ENABLED) return 'ko';
    const savedLang = localStorage.getItem('language') as Language;
    return savedLang || 'ko';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  useEffect(() => {
    // HTML lang 속성 업데이트
    document.documentElement.lang = language;
  }, [language]);

  const value: LanguageContextType = {
    language,
    setLanguage,
    t: translations[language],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}


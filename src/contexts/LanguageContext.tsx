/// <reference types="vite/client" />
import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Language, translations, TranslationKey } from '../heebong';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationKey;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

/**
 * 언어 버튼(KO, EN, FR) 보이기.
 * 미리보기는 VITE_LANG_SWITCH=1로 빌드해서 켜고, 실제 사이트는 히봉이 확인할 때까지 한국어만 보여 줍니다.
 * 저장된 언어 설정(localStorage의 language)은 그대로 씁니다.
 */
export const LANGUAGE_SWITCH_ENABLED = import.meta.env.VITE_LANG_SWITCH === "1";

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


/** 언어 설정 밖(예시 화면 미리보기 페이지)에서도 쓸 수 있게, 없으면 한국어를 돌려줍니다. */
export function useCurrentLanguage(): Language {
  return useContext(LanguageContext)?.language ?? 'ko';
}

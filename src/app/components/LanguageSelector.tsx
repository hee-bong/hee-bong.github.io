import { useLanguage } from "../../contexts/LanguageContext";
import { Language } from "../../heebong";

const languages: { code: Language; label: string; shortLabel: string }[] = [
  { code: "ko", label: "한국어", shortLabel: "KO" },
  { code: "en", label: "English", shortLabel: "EN" },
  { code: "fr", label: "Français", shortLabel: "FR" },
];

export function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="lang font-en" role="group" aria-label={t.nav.languageLabel}>
      {languages.map((lang) => (
        <button
          key={lang.code}
          type="button"
          lang={lang.code}
          aria-pressed={language === lang.code}
          aria-label={lang.label}
          title={lang.label}
          onClick={() => setLanguage(lang.code)}
        >
          {lang.shortLabel}
        </button>
      ))}
    </div>
  );
}

import { useLanguage } from "../../contexts/LanguageContext";
import { LanguageSelector } from "./LanguageSelector";

export function Navbar() {
  const { t } = useLanguage();

  return (
    <header className="nav">
      <div className="container nav-inner">
        <a className="nav-brand" href="#top">
          <span className="nav-mark" aria-hidden="true">
            ✱
          </span>
          <span>{t.hero.name}</span>
          <span className="nav-role font-en">{t.hero.role}</span>
        </a>
        <div className="nav-right">
          <nav aria-label={t.nav.menuLabel}>
            <ul className="nav-links" style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {t.nav.links.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <LanguageSelector />
        </div>
      </div>
    </header>
  );
}

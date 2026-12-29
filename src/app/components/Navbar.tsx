import { useEffect, useRef } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import { LanguageSelector } from "./LanguageSelector";
import { LANGUAGE_SWITCH_ENABLED } from "../../contexts/LanguageContext";

export function Navbar({ showBrand = true }: { showBrand?: boolean }) {
  const { t } = useLanguage();
  const barRef = useRef<HTMLSpanElement>(null);

  // 스크롤 진행 막대: 읽은 만큼 위쪽 메뉴 아래 선이 강조색으로 찹니다.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = barRef.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header className="nav">
      <span ref={barRef} className="nav-progress" aria-hidden="true" />
      <div className="container nav-inner">
        <a
          className={`nav-brand${showBrand ? "" : " is-hidden"}`}
          href="#top"
          aria-hidden={!showBrand}
          tabIndex={showBrand ? 0 : -1}
        >
          <span>{t.hero.name}</span>
          <span className="nav-role font-en">{t.hero.role}</span>
        </a>
        <div className="nav-right">
          <nav aria-label={t.nav.menuLabel}>
            <ul className="nav-links" style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {t.nav.links.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`}>
                    {l.id === "projects" && import.meta.env.VITE_PROJECTS_VIEW === "tabs" ? t.projectCatalog.navLabel : l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {LANGUAGE_SWITCH_ENABLED && <LanguageSelector />}
        </div>
      </div>
    </header>
  );
}

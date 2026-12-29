import { useCallback, useEffect, useRef, useState } from "react";
import { FilledIcon } from "./components/FilledIcon";
import { Navbar } from "./components/Navbar";
import {
  Career,
  Feedback,
  Footer,
  Glance,
  Hero,
  HowIWork,
  OtherProjects,
  ProjectCatalog,
  Projects,
} from "./components/Sections";
import { ProjectDialog } from "./components/ProjectDialog";
import { useLanguage } from "../contexts/LanguageContext";

// 프로젝트 상세 주소: #/projects/<slug>
// 섹션 주소: #projects, #feedback 처럼 섹션 id
const PROJECT_PREFIX = "#/projects/";

function projectFromHash(hash: string) {
  return hash.startsWith(PROJECT_PREFIX)
    ? decodeURIComponent(hash.slice(PROJECT_PREFIX.length))
    : null;
}

/** 프로젝트 보여 주는 방식. 두 번째 시안은 VITE_PROJECTS_VIEW=tabs로 빌드해 분야별 탭 하나로 보여 줍니다. */
export const PROJECTS_AS_TABS = import.meta.env.VITE_PROJECTS_VIEW === "tabs";

/** 일하는 방식 섹션 보이기 (히봉 요청으로 2026년 12월 숨김) */
const SHOW_HOW_I_WORK = false;

export default function App() {
  const { t } = useLanguage();
  const pageRef = useRef<HTMLDivElement>(null);
  const [openSlug, setOpenSlug] = useState<string | null>(() =>
    projectFromHash(window.location.hash),
  );
  const [closing, setClosing] = useState(false);
  const originRef = useRef<HTMLElement | null>(null);
  const pushedRef = useRef(false);
  const [showTop, setShowTop] = useState(false);
  const knownSlugs = useRef(new Set<string>());
  // 두 번째 시안(분야별 탭)은 카드 15개 모두 상세 화면이 있습니다.
  const slugList = PROJECTS_AS_TABS
    ? t.projectCatalog.items.map((p) => p.slug)
    : t.projects.items.map((p) => p.slug);
  knownSlugs.current = new Set(slugList);

  const validSlug = openSlug && slugList.includes(openSlug) ? openSlug : null;

  // 주소가 바뀌면 상세 화면을 열거나 닫습니다.
  useEffect(() => {
    const onHash = () => {
      const slug = projectFromHash(window.location.hash);
      if (slug && !knownSlugs.current.has(slug)) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
        setOpenSlug(null);
        window.scrollTo(0, 0);
        return;
      }
      if (slug) {
        if (!originRef.current) {
          originRef.current = document.querySelector<HTMLElement>(
            `[data-project-card="${CSS.escape(slug)}"]`,
          );
        }
        setClosing(false);
        setOpenSlug(slug);
      } else {
        setOpenSlug((cur) => {
          if (cur) setClosing(true);
          return cur;
        });
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // 처음 열 때 섹션 주소면 그 섹션으로, 프로젝트 주소면 프로젝트 목록 위치로 갑니다.
  // 없는 프로젝트 주소(예: 예전 #/projects/event-calendar)면 주소를 지우고 첫 화면을 보여 줍니다.
  useEffect(() => {
    const hash = window.location.hash;
    const slug = projectFromHash(hash);
    if (slug && !t.projects.items.some((p) => p.slug === slug)) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      setOpenSlug(null);
      window.scrollTo(0, 0);
      return;
    }
    const id = slug ? "projects" : hash.slice(1);
    if (!id) return;
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "auto" });
      if (slug) {
        originRef.current = document.querySelector<HTMLElement>(
          `[data-project-card="${CSS.escape(slug)}"]`,
        );
      }
    });
  }, []);

  const openProject = useCallback((slug: string, from: HTMLElement) => {
    originRef.current = from;
    pushedRef.current = true;
    window.location.hash = `${PROJECT_PREFIX}${slug}`;
  }, []);

  const requestClose = useCallback(() => {
    if (pushedRef.current) {
      // 사이트 안에서 연 경우: 뒤로 가기와 같게 처리합니다.
      pushedRef.current = false;
      window.history.back();
    } else {
      // 주소로 바로 연 경우: 프로젝트 목록 주소로 바꿉니다.
      window.history.replaceState(null, "", "#projects");
      setClosing(true);
    }
  }, []);

  const onClosed = useCallback(() => {
    const origin = originRef.current;
    setOpenSlug(null);
    setClosing(false);
    originRef.current = null;
    // 닫은 뒤에는 누른 카드로 선택 위치를 돌려줍니다.
    requestAnimationFrame(() => origin?.focus({ preventScroll: true }));
  }, []);

  // 상세 화면이 열려 있는 동안 뒤쪽 화면은 누를 수 없게 둡니다.
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    if (validSlug) page.setAttribute("inert", "");
    else page.removeAttribute("inert");
  }, [validSlug]);

  // 문서 제목은 언어와 열린 프로젝트에 맞춰 바뀝니다.
  useEffect(() => {
    const p = t.projects.items.find((x) => x.slug === validSlug);
    document.title = p ? `${p.title} | ${t.meta.title}` : t.meta.title;
  }, [t, validSlug]);

  // 맨 위로 버튼
  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > window.innerHeight * 0.8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="site">
      <div ref={pageRef} id="top">
        <a className="skip-link" href="#projects">
          {t.hero.ctaProjects}
        </a>
        <Navbar />
        <main>
          <Hero />
          <Glance />
          {PROJECTS_AS_TABS ? (
            <ProjectCatalog onOpen={openProject} />
          ) : (
            <>
              <Projects onOpen={openProject} />
              <OtherProjects />
            </>
          )}
          {/* 일하는 방식은 잠시 숨겨 둡니다. 다시 보이려면 아래 줄을 살리면 됩니다. */}
          {SHOW_HOW_I_WORK && <HowIWork />}
          <Feedback />
          <Career />
        </main>
        <Footer />
        <button
          type="button"
          className="fab"
          data-hidden={!showTop}
          tabIndex={showTop ? 0 : -1}
          aria-hidden={!showTop}
          aria-label={t.footer.backToTop}
          title={t.footer.backToTop}
          onClick={() => {
            window.scrollTo({ top: 0 });
            document.querySelector<HTMLElement>(".nav-brand")?.focus({ preventScroll: true });
          }}
        >
          <FilledIcon name="arrowUp" size={20} />
        </button>
      </div>
      {validSlug && (
        <ProjectDialog
          slug={validSlug}
          origin={originRef.current}
          closing={closing}
          onRequestClose={requestClose}
          onClosed={onClosed}
        />
      )}
    </div>
  );
}

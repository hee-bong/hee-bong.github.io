import { type ReactElement, useEffect, useLayoutEffect, useRef } from "react";
import { FilledIcon } from "./FilledIcon";
import { useLanguage } from "../../contexts/LanguageContext";
import { prefersReducedMotion } from "../lib/motion";
import { AccountDetail, LearnDetail, Scaled, SiteDetail, WebinarDetail } from "./mockups";
import { SCENES as ALL_SCENES } from "./motion-mocks/scenes";

// 비교용: VITE_NO_VISUALS=1로 만들면 상세 창에 예시 화면 없이 글만 보여 줍니다.
const NO_VISUALS = import.meta.env.VITE_NO_VISUALS === "1";
// VITE_VISUALS=selected로 만들면, 화면이 꼭 있어야 와닿는 경험만 예시 화면을 남깁니다.
const SELECTED = ["exp-2-4", "exp-4-5", "exp-3-2", "exp-4-1", "exp-1-2", "exp-6-1", "exp-6-2", "exp-6-3", "exp-6-4"];
const ONLY_SELECTED = import.meta.env.VITE_VISUALS === "selected";
const SCENES: typeof ALL_SCENES = NO_VISUALS
  ? {}
  : ONLY_SELECTED
    ? Object.fromEntries(Object.entries(ALL_SCENES).filter(([k]) => SELECTED.includes(k)))
    : ALL_SCENES;
import { Stage } from "./motion-mocks/Stage";

/** 상세 화면의 예시 화면 (960x600). 예시라는 표시는 주소 칸의 example.com이 맡습니다. */
const DETAILS: Record<string, () => ReactElement> = {
  "global-site": () => <SiteDetail />,
  "account-migration": () => <AccountDetail />,
  "learning-platform": () => <LearnDetail />,
  "webinar-platform": () => <WebinarDetail />,
};

interface Props {
  slug: string;
  /** 누른 카드. 상세 화면이 이 자리에서 열리고 닫힐 때 이 자리로 돌아갑니다. */
  origin: HTMLElement | null;
  closing: boolean;
  onRequestClose: () => void;
  onClosed: () => void;
}

const DURATION = 350;
const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";

/** 카드 자리와 상세 화면 자리를 잇는 변환값 */
function flipFrom(origin: HTMLElement, panel: HTMLElement) {
  const a = origin.getBoundingClientRect();
  const b = panel.getBoundingClientRect();
  if (!a.width || !b.width) return null;
  const sx = a.width / b.width;
  const sy = a.height / b.height;
  return `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${sx}, ${sy})`;
}

export function ProjectDialog({ slug, origin, closing, onRequestClose, onClosed }: Props) {
  const { t } = useLanguage();
  // 두 번째 시안(분야별 탭)에서는 모든 카드가 짧은 상세 창을 씁니다. 예시 화면이 있는 카드는 그림도 함께 보여 줍니다.
  const c = t.projectCatalog.items.find((x) => x.slug === slug);
  const p = c ? undefined : t.projects.items.find((x) => x.slug === slug);
  const panelRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // 열기
  useLayoutEffect(() => {
    const panel = panelRef.current;
    const backdrop = backdropRef.current;
    if (!panel || !backdrop) return;
    if (prefersReducedMotion() || typeof panel.animate !== "function") return;
    const from = origin && document.contains(origin) ? flipFrom(origin, panel) : null;
    panel.animate(
      [
        { transform: from ?? "translateY(24px) scale(0.98)", opacity: from ? 1 : 0 },
        { transform: "none", opacity: 1 },
      ],
      { duration: DURATION, easing: EASE },
    );
    // 내용은 자리를 잡은 뒤에 보입니다.
    const content = panel.querySelector<HTMLElement>(".dialog-content");
    content?.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 200,
      delay: from ? 150 : 0,
      easing: "ease-out",
      fill: "backwards",
    });
    backdrop.animate([{ opacity: 0 }, { opacity: 1 }], { duration: DURATION, easing: "ease-out" });
    // 닫기 버튼은 패널이 늘어나는 동안 함께 찌그러지지 않도록, 자리를 잡은 뒤에 나타납니다.
    closeRef.current?.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 150,
      delay: from ? DURATION - 50 : 0,
      easing: "ease-out",
      fill: "backwards",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 닫기: 원래 카드 자리로 돌아갑니다.
  useEffect(() => {
    if (!closing) return;
    const panel = panelRef.current;
    const backdrop = backdropRef.current;
    if (!panel || !backdrop || prefersReducedMotion() || typeof panel.animate !== "function") {
      onClosed();
      return;
    }
    const to = origin && document.contains(origin) ? flipFrom(origin, panel) : null;
    const content = panel.querySelector<HTMLElement>(".dialog-content");
    content?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: "forwards" });
    // 닫기 버튼은 패널이 줄어들기 전에 먼저 사라져, 찌그러진 모양이 보이지 않게 합니다.
    closeRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 80, fill: "forwards" });
    const anim = panel.animate(
      [
        { transform: "none", opacity: 1 },
        { transform: to ?? "translateY(24px) scale(0.98)", opacity: to ? 1 : 0 },
      ],
      { duration: DURATION, easing: EASE, fill: "forwards" },
    );
    backdrop.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: DURATION,
      easing: "ease-out",
      fill: "forwards",
    });
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      onClosed();
    };
    anim.onfinish = finish;
    const timer = window.setTimeout(finish, DURATION + 100);
    return () => window.clearTimeout(timer);
  }, [closing, origin, onClosed]);

  // 처음 선택 위치, Esc, Tab 순환
  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onRequestClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onRequestClose]);

  if (!p && !c) return null;
  if (!p && c) {
    const titleId = `dialog-title-${c.slug}`;
    return (
      <div className="dialog-root">
        <div ref={backdropRef} className="dialog-backdrop" onClick={onRequestClose} aria-hidden="true" />
        <div
          ref={panelRef}
          className={`dialog-panel${(c.visual && !NO_VISUALS && !ONLY_SELECTED) || SCENES[c.slug] ? "" : " dialog-panel--short"}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <button
            ref={closeRef}
            type="button"
            className="dialog-close"
            onClick={onRequestClose}
            aria-label={t.projectCatalog.close}
          >
            <FilledIcon name="close" size={22} />
          </button>
          <div className="dialog-content">
            {/* 제목과 요약을 먼저 두고, 회사, 기간, 프로젝트는 아래 한 줄 정보 칸으로 나눠 보여 줍니다. */}
            <header className="dialog-head">
              <h2 id={titleId} className="dialog-title">
                {c.title}
              </h2>
              <p className="dialog-summary">{c.text}</p>
              <dl className="dialog-facts">
                <div>
                  <dt>{t.projectCatalog.factLabels.company}</dt>
                  <dd>{c.company}</dd>
                </div>
                {c.period && (
                  <div>
                    <dt>{t.projectCatalog.factLabels.period}</dt>
                    <dd className="mk-num">{c.period}</dd>
                  </div>
                )}
                {c.project && (
                  <div>
                    <dt>{t.projectCatalog.factLabels.project}</dt>
                    <dd>{c.project}</dd>
                  </div>
                )}
              </dl>
            </header>
            {/* 움직이는 예시 화면이 있으면 그것을, 없으면 예전 멈춘 그림을 보여 줍니다. */}
            {SCENES[c.slug] && (
              <div className="dialog-motion">
                <Stage scene={SCENES[c.slug]} />
              </div>
            )}
            {!NO_VISUALS && !ONLY_SELECTED && !SCENES[c.slug] && c.visual && DETAILS[c.visual] && (
              <div className="dialog-visual">
                <Scaled width={960} height={600} fluidBelow={640}>
                  {DETAILS[c.visual]()}
                </Scaled>
              </div>
            )}
            <div className="dialog-body">
              <div className="dialog-blocks">
                <section className="dialog-block">
                  <h3>{t.projectCatalog.pointsLabel}</h3>
                  <ul className="dialog-points">
                    {c.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  {c.category === "personal" && <p className="dialog-note">{t.projectCatalog.personalNote}</p>}
                </section>
                <section className="dialog-block">
                  <h3>{t.projectCatalog.tagsLabel}</h3>
                  <ul className="cat-tags">
                    {c.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (!p) return null;
  const L = t.projects.labels;
  const titleId = `dialog-title-${p.slug}`;

  return (
    <div className="dialog-root">
      <div ref={backdropRef} className="dialog-backdrop" onClick={onRequestClose} aria-hidden="true" />
      <div
        ref={panelRef}
        className="dialog-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button
          ref={closeRef}
          type="button"
          className="dialog-close"
          onClick={onRequestClose}
          aria-label={t.projects.close}
        >
          <FilledIcon name="close" size={22} />
        </button>
        <div className="dialog-content">
          {/* 열자마자 제목과 한 줄 설명이 보이도록 그림보다 위에 둡니다. */}
          <header className="dialog-head">
            <span className="project-period">{p.period}</span>
            <h2 id={titleId} className="dialog-title">
              {p.title}
            </h2>
            <p className="dialog-summary">{p.summary}</p>
          </header>
          <div className="dialog-visual">
            <Scaled width={960} height={600} fluidBelow={640}>
              {DETAILS[p.slug]?.()}
            </Scaled>
          </div>
          <div className="dialog-body">
            <div className="dialog-blocks">
              <section className="dialog-block">
                <h3>{L.problem}</h3>
                <p>{p.problem}</p>
              </section>
              <section className="dialog-block">
                <h3>{L.decision}</h3>
                <p>{p.decision}</p>
              </section>
              <section className="dialog-block">
                <h3>{L.work}</h3>
                <p>{p.work}</p>
              </section>
              <section className="dialog-block">
                <h3>{L.result}</h3>
                <p>{p.result}</p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

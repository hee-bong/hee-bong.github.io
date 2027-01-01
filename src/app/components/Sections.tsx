import { type KeyboardEvent, MouseEvent, type ReactElement, useEffect, useLayoutEffect, useRef, useState } from "react";
import { FilledIcon } from "./FilledIcon";
import { useLanguage } from "../../contexts/LanguageContext";
import { motionEnabled, prefersReducedMotion, Reveal, useCountUp, useInView } from "../lib/motion";
import { AccountThumb, LearnThumb, Scaled, SiteThumb, WebinarThumb } from "./mockups";



/** 대표 프로젝트 카드의 예시 화면 (480x320) */
const THUMBS: Record<string, () => ReactElement> = {
  "global-site": () => <SiteThumb />,
  "account-migration": () => <AccountThumb />,
  "learning-platform": () => <LearnThumb />,
  "webinar-platform": () => <WebinarThumb />,
};

function Icon({ name, size = 40 }: { name: string; size?: number }) {
  return <FilledIcon name={name} size={size} className="icon-pop" />;
}

/* ===== 1. 첫 화면 ===== */
export function Hero() {
  const { t } = useLanguage();
  const h = t.hero;
  let i = 0;
  const words = h.headline.split(" ");
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container">
        <h1 id="hero-title" className="hero-title">
          <span className="sr-only">{h.headline}</span>
          <span aria-hidden="true">
            {words.map((w, wi) => (
              <span key={wi}>
                <span className="hero-word">
                  {Array.from(w).map((ch) => (
                    <span
                      key={i}
                      className="hero-char"
                      style={{ ["--i" as string]: i++ }}
                    >
                      {ch}
                    </span>
                  ))}
                </span>
                {h.headlineIcons?.[wi] && (
                  <span className="hero-icon" style={{ ["--i" as string]: i + 2 }}>
                    <FilledIcon name={h.headlineIcons[wi]} size={20} />
                  </span>
                )}
                {wi === h.headlineBreakAfter - 1 ? (
                  <br />
                ) : wi < words.length - 1 ? (
                  " "
                ) : null}
                {wi === (h.headlineMobileBreakAfter ?? 0) - 1 && <br className="br-mobile" />}
              </span>
            ))}
          </span>
        </h1>
      </div>
    </section>
  );
}

/* ===== 2. 한눈에 보기 ===== */
// 한눈에 보기 C안: 문장을 크게 쓰고 숫자만 연한 강조 면에 담습니다.
// 숫자 면은 80ms 간격으로 하나씩 튀어나오고, 숫자는 0에서 올라갑니다.
/**
 * 한눈에 보기 한 줄. 세 줄이 따로 반응하면 첫 두 줄은 화면 끝에 걸치자마자 끝나 버려서,
 * 목록 전체가 화면 안쪽까지 들어왔을 때 한 번에 시작하고 줄마다 0.35초씩 늦게 나타납니다.
 */
const GLANCE_STEP = 350;

/** 한눈에 보기 줄 오른쪽 그림: 숫자를 다시 보여 줄 뿐, 새 사실은 없습니다. */
function GlanceGraphic({ kind, num, langs }: { kind?: string; num: number; langs: string[] }) {
  if (kind === "bar")
    return (
      <span className="gg gg-bar">
        {Array.from({ length: num }, (_, k) => (
          <i key={k} style={{ ["--k" as string]: k }} />
        ))}
        <i className="gg-more" style={{ ["--k" as string]: num }} />
      </span>
    );
  if (kind === "dots")
    return (
      <span className="gg gg-dots">
        {Array.from({ length: num }, (_, k) => (
          <i key={k} style={{ ["--k" as string]: k }} />
        ))}
      </span>
    );
  if (kind === "langs")
    return (
      <span className="gg gg-langs">
        {langs.map((l, k) => (
          <span key={l} lang={["ko", "en", "ja", "es"][k]} style={{ ["--k" as string]: k }}>
            {l}
          </span>
        ))}
      </span>
    );
  return null;
}

function GlanceItem({
  num,
  unit,
  full,
  index,
  inView,
  graphic,
  langs,
}: {
  num: number;
  unit: string;
  full: string;
  index: number;
  inView: boolean;
  graphic?: string;
  langs: string[];
}) {
  const delay = index * GLANCE_STEP;
  const value = useCountUp(num, inView, delay + 200);
  const head = `${num}${unit}`;
  const rest = full.startsWith(head) ? full.slice(head.length) : ` ${full}`;
  return (
    <li
      className={`glance-line reveal${inView ? " is-in" : ""}`}
      style={{ ["--d" as string]: `${delay}ms` }}
    >
      <span className="sr-only">{full}</span>
      <span className="glance-text" aria-hidden="true">
        <span className="glance-pill">
          <span className="glance-big">{value}</span>
          {/* 알약은 inline-flex라 단위 앞 공백이 사라지므로, 앞 공백은 줄바꿈 없는 공백으로 바꿔 보이게 합니다 (4 languages) */}
          <span className="glance-unit">{unit.replace(/^ /, "\u00a0")}</span>
        </span>
        <span className="glance-rest">{rest}</span>
      </span>
      <span className="glance-graphic" aria-hidden="true">
        <GlanceGraphic kind={graphic} num={num} langs={langs} />
      </span>
    </li>
  );
}

export function Glance() {
  const { t } = useLanguage();
  const [listRef, listIn] = useInView<HTMLUListElement>("0px 0px -30% 0px");
  return (
    <section className="section" id="glance" aria-labelledby="glance-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="glance-title" className="section-title">
            {t.glance.title}
          </h2>
        </Reveal>
        <ul className="glance-lines" ref={listRef}>
          {t.glance.items.map((g, i) => (
            <GlanceItem
              key={i}
              index={i}
              num={g.num}
              unit={g.unit}
              full={g.full}
              graphic={g.graphic}
              langs={t.glance.langs}
              inView={listIn}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ===== 3. 대표 프로젝트 ===== */
export function Projects({
  onOpen,
}: {
  onOpen: (slug: string, from: HTMLElement) => void;
}) {
  const { t } = useLanguage();
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="projects-title" className="section-title">
            {t.projects.title}
          </h2>
        </Reveal>
        <ul className="project-grid">
          {t.projects.items.map((p, i) => (
            <Reveal as="li" key={p.slug} index={i}>
              <a
                className="card project-card"
                href={`#/projects/${p.slug}`}
                data-project-card={p.slug}
                onClick={(e: MouseEvent<HTMLAnchorElement>) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                  e.preventDefault();
                  onOpen(p.slug, e.currentTarget);
                }}
              >
                <div className="project-visual" aria-hidden="true">
                  <Scaled width={480} height={320}>
                    {THUMBS[p.slug]?.()}
                  </Scaled>
                </div>
                <div className="project-body">
                  <span className="project-period">{p.period}</span>
                  <h3 className="project-title">{p.title}</h3>
                  <p className="project-summary">{p.summary}</p>
                  <span className="project-more">
                    {t.projects.open}
                    <FilledIcon name="arrowRight" size={16} />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ===== 3-B. 카테고리별 프로젝트 (두 번째 시안) ===== */
/**
 * 분야 탭을 누르면 그 분야의 프로젝트만 보여 줍니다. 탭은 화살표 키, Home, End로도 옮길 수 있습니다.
 * 카드에는 그림 없이 글만 두고, 어느 카드든 누르면 상세 화면이 열립니다.
 */
export function ProjectCatalog({
  onOpen,
}: {
  onOpen: (slug: string, from: HTMLElement) => void;
}) {
  const { t } = useLanguage();
  const c = t.projectCatalog;
  const [active, setActive] = useState(c.categories[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  // 탭 줄이 넘칠 때, 아직 가려진 탭이 있는 쪽 끝만 흐리게 해서 더 있다는 걸 보여 줍니다.
  const rowRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: false, end: false });
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const update = () => {
      const max = row.scrollWidth - row.clientWidth;
      setEdges({ start: row.scrollLeft > 2, end: row.scrollLeft < max - 2 });
    };
    update();
    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      row.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  const countOf = (id: string) =>
    id === "all" ? c.items.length : c.items.filter((p) => p.category === id).length;
  const labelOf = (id: string) => c.categories.find((k) => k.id === id)?.label ?? "";

  // 분야 안에서 같은 프로젝트끼리 묶습니다.
  type Item = (typeof c.items)[number];
  const cats = active === "all" ? c.categories.filter((k) => k.id !== "all").map((k) => k.id) : [active];
  const groups = cats
    .map((cat) => {
      // 같은 프로젝트끼리 묶고, 어느 프로젝트에도 속하지 않는 일은 맨 뒤 "단독 프로젝트" 묶음으로 모읍니다.
      // 분야 전체가 단독 일뿐이면(개인 프로젝트) 소제목 없이 둡니다.
      const inCat = c.items.filter((x) => x.category === cat);
      const projects: { project: string; items: Item[] }[] = [];
      for (const it of inCat.filter((x) => x.project)) {
        const g = projects.find((p) => p.project === it.project);
        if (g) g.items.push(it);
        else projects.push({ project: it.project, items: [it] });
      }
      const solo = inCat.filter((x) => !x.project);
      if (solo.length) projects.push({ project: projects.length ? c.soloLabel : "", items: solo });
      return { category: cat, projects };
    })
    .filter((g) => g.projects.length > 0);
  // 프로젝트로 묶지 않고, 같은 프로젝트 카드끼리 이어지게 순서만 맞춘 뒤 한 격자에 놓습니다.
  const flat = groups.map((g) => ({ category: g.category, items: g.projects.flatMap((pg) => pg.items) }));
  const order = flat.flatMap((g) => g.items.map((x) => x.slug));
  const TitleTag = active === "all" ? "h4" : "h3";
  const renderCard = (p: Item, i: number) => (
    <li key={p.slug} className="cat-item" style={{ ["--d" as string]: `${Math.min(i, 12) * 50}ms` }}>
      {/* 썸네일 그림 없이 글로만. 모든 카드가 상세 화면을 엽니다. */}
      <a
        className="card project-card cat-card"
        href={`#/projects/${p.slug}`}
        data-project-card={p.slug}
        onClick={(e: MouseEvent<HTMLAnchorElement>) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
          e.preventDefault();
          onOpen(p.slug, e.currentTarget);
        }}
      >
        <div className="cat-body">
          <span className="cat-meta">
            <span>{p.company}</span>
            {p.period && <span className="cat-period">{p.period}</span>}
          </span>
          <TitleTag className="cat-title">{p.title}</TitleTag>
          <p className="cat-text">{p.text}</p>
          <ul className="cat-tags">
            {p.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          {/* "자세히 보기" 글자 대신 오른쪽 위 작은 화살표로 누를 수 있다는 것만 알립니다. 화면 읽기 프로그램에는 글자로 읽힙니다. */}
          <span className="sr-only">{c.open}</span>
        </div>
        <span className="cat-arrow" aria-hidden="true">
          <FilledIcon name="arrowOut" size={16} />
        </span>
      </a>
    </li>
  );

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = c.categories.length;
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % n;
    else if (e.key === "ArrowLeft") next = (i - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(c.categories[next].id);
    tabRefs.current[next]?.focus();
    tabRefs.current[next]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="projects-title" className="section-title">
            {c.title}
          </h2>
          <p className="section-intro">{c.intro}</p>
        </Reveal>
        <Reveal>
          <div
            ref={rowRef}
            className="cat-tabs"
            role="tablist"
            aria-label={c.tabsLabel}
            data-fade-start={edges.start || undefined}
            data-fade-end={edges.end || undefined}
          >
            {c.categories.map((k, i) => (
              <button
                key={k.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`cat-tab-${k.id}`}
                aria-selected={active === k.id}
                aria-controls="cat-panel"
                tabIndex={active === k.id ? 0 : -1}
                className="cat-tab"
                onClick={(e) => {
                  setActive(k.id);
                  e.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
                }}
                onKeyDown={(e) => onKey(e, i)}
              >
                {k.label}
                <span className="cat-count">{countOf(k.id)}</span>
              </button>
            ))}
          </div>
        </Reveal>
        <div id="cat-panel" role="tabpanel" aria-labelledby={`cat-tab-${active}`} className="cat-panel">
          {active === "personal" && <p className="cat-note">{c.personalNote}</p>}
          {/* 위계: 분야 탭 > 카드. 프로젝트 이름은 상세 창에서만 보여 줍니다. 전체 탭에서는 분야 제목이 붙습니다. */}
          <div key={active}>
            {flat.map((g) => (
              <div key={g.category} className="cat-group">
                {active === "all" && <h3 className="cat-group-title">{labelOf(g.category)}</h3>}
                <ul className="cat-grid">{g.items.map((p) => renderCard(p, order.indexOf(p.slug)))}</ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===== 4. 그 밖의 프로젝트 ===== */
/** 회사 이름 옆 정보 아이콘: 마우스를 올리거나, 누르거나, Tab으로 오면 한 줄 설명이 뜹니다. */
function CompanyTip({ label, text }: { label: string; text: string }) {
  const [open, setOpen] = useState(false);
  const id = `tip-${label.replace(/\s+/g, "-")}`;
  return (
    <span className={`tip${open ? " is-open" : ""}`} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        className="tip-btn"
        aria-label={label}
        aria-describedby={id}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      >
        <FilledIcon name="info" size={16} />
      </button>
      <span role="tooltip" id={id} className="tip-box">
        {text}
      </span>
    </span>
  );
}

export function OtherProjects() {
  const { t } = useLanguage();
  return (
    <section className="section" id="other-projects" aria-labelledby="other-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="other-title" className="section-title">
            {t.otherProjects.title}
          </h2>
        </Reveal>
        {/* 회사별로 묶어 보여 줍니다. 순서는 문구 파일에 적힌 순서를 따릅니다. */}
        {Array.from(new Set(t.otherProjects.items.map((o) => o.company))).map((company) => (
          <Reveal key={company} className="other-group">
            <h3 className="other-company">
              {company}
              {t.otherProjects.companyAbout[company] && (
                <CompanyTip label={`${company} ${t.otherProjects.aboutLabel}`} text={t.otherProjects.companyAbout[company]} />
              )}
            </h3>
            {/* 모바일에서는 툴팁 대신 회사 이름 아래 한 줄 설명으로 보여 줍니다. */}
            {t.otherProjects.companyAbout[company] && (
              <p className="other-about">{t.otherProjects.companyAbout[company]}</p>
            )}
            <ul className="other-list">
              {t.otherProjects.items
                .filter((o) => o.company === company)
                .map((o) => (
                  <li key={o.name}>
                    <h4 className="other-name">
                      {o.name}
                      <span className="other-period">{o.period}</span>
                    </h4>
                    <p>{o.text}</p>
                  </li>
                ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ===== 5. 일하는 방식 ===== */
export function HowIWork() {
  const { t } = useLanguage();
  return (
    <section className="section" id="how-i-work" aria-labelledby="work-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="work-title" className="section-title">
            {t.howIWork.title}
          </h2>
        </Reveal>
        <ul className="work-grid">
          {t.howIWork.items.map((w, i) => (
            <Reveal as="li" key={w.lead} index={i} className="card work-card">
              <Icon name={w.icon} size={36} />
              <h3 className="work-lead">{w.lead}</h3>
              <p className="work-example">{w.example}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ===== 7. 동료의 이야기 ===== */
/** 원문은 그대로 두고, 고른 구절에만 형광펜 표시를 합니다. */
function Marked({ text, mark }: { text: string; mark?: string }) {
  const at = mark ? text.indexOf(mark) : -1;
  if (!mark || at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <mark className="hl">{mark}</mark>
      {text.slice(at + mark.length)}
    </>
  );
}

// 메시지 앱처럼 연도별로 묶은 말풍선. 스크롤하면 하나씩 나타납니다.
/**
 * 말풍선: 화면에 들어오면 점 세 개가 잠깐 보였다가 메시지로 바뀝니다. 한 번만.
 * 말풍선 크기는 처음부터 메시지 크기라 화면이 밀리지 않고, 글은 화면 읽기 도구에 늘 읽힙니다.
 */
/**
 * 말풍선: 처음에는 점 세 개만 든 작은 말풍선으로 나오고,
 * 0.7초 뒤 글이 들어오면서 말풍선이 글 크기만큼 부드럽게 커집니다.
 */
function ChatBubble({ text, mark }: { text: string; mark?: string }) {
  const [ref, inView] = useInView<HTMLLIElement>();
  const [typing, setTyping] = useState(() => motionEnabled() && !prefersReducedMotion());
  const from = useRef<DOMRect | null>(null);

  useEffect(() => {
    if (!inView || !typing) return;
    const id = window.setTimeout(() => {
      from.current = ref.current?.getBoundingClientRect() ?? null;
      setTyping(false);
    }, 700);
    return () => window.clearTimeout(id);
  }, [inView, typing, ref]);

  useLayoutEffect(() => {
    const el = ref.current;
    const first = from.current;
    if (typing || !el || !first || typeof el.animate !== "function") return;
    from.current = null;
    const last = el.getBoundingClientRect();
    el.animate(
      [
        { width: `${first.width}px`, height: `${first.height}px` },
        { width: `${last.width}px`, height: `${last.height}px` },
      ],
      { duration: 420, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" },
    );
  }, [typing, ref]);

  return (
    <li ref={ref} className={`chat-bubble reveal${inView ? " is-in" : ""}${typing ? " is-typing" : ""}`}>
      <span className="chat-dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <blockquote>
        <p>
          <Marked text={text} mark={mark} />
        </p>
      </blockquote>
    </li>
  );
}

// 고른 다섯 개를 먼저 보여 주고, 나머지는 "더 보기"로 펼칩니다.
export function Feedback() {
  const { t } = useLanguage();
  const [all, setAll] = useState(false);
  const featured = new Set<number>(t.featuredFeedback);
  const hidden = t.feedbackData.length - featured.size;
  const groups: { year: string; items: { idx: number; text: string; mark?: string }[] }[] = [];
  t.feedbackData.forEach((f, idx) => {
    if (!all && !featured.has(idx)) return;
    const item = { idx, text: f.feedback, mark: t.feedbackHighlights[idx] };
    const last = groups[groups.length - 1];
    if (last && last.year === f.date) last.items.push(item);
    else groups.push({ year: f.date, items: [item] });
  });

  return (
    <section className="section" id="feedback" aria-labelledby="feedback-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="feedback-title" className="section-title">
            {t.feedback.title}
          </h2>
        </Reveal>
        <div className="chat" id="feedback-list">
          {groups.map((g) => (
            <div className="chat-group" key={g.year}>
              <Reveal as="p" className="chat-date">
                {g.year}
              </Reveal>
              <ul className="chat-list">
                {g.items.map((it) => (
                  <ChatBubble key={it.idx} text={it.text} mark={it.mark} />
                ))}
              </ul>
            </div>
          ))}
        </div>
        {hidden > 0 && (
          <div className="chat-more">
            <button
              type="button"
              className="btn btn-secondary"
              aria-expanded={all}
              aria-controls="feedback-list"
              onClick={() => setAll((v) => !v)}
            >
              {all ? t.feedback.less : t.feedback.more}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ===== 8. 경력과 연락처 ===== */
function toYear(ym: string) {
  const [y, m] = ym.split(".").map(Number);
  return y + (m - 1) / 12;
}

export function Career() {
  const [cv, setCv] = useState("1");
  const { t } = useLanguage();
  const c = t.career;
  const now = new Date();
  const nowY = now.getFullYear() + now.getMonth() / 12 + 1 / 12;
  const startY = 2020;
  const endY = Math.max(2027, Math.ceil(nowY));
  const span = endY - startY;
  const pos = (y: number) => ((y - startY) / span) * 100;
  const years = Array.from({ length: endY - startY }, (_, i) => startY + i);
  const rows = [...c.experience].reverse(); // 오래된 순서로 위에서 아래로

  return (
    <section className="section" id="career" aria-labelledby="career-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="career-title" className="section-title">
            {c.title}
          </h2>
        </Reveal>

        <Reveal className="card timeline">
          <h3 className="sr-only">{c.experienceTitle}</h3>
          <div className="timeline-axis" aria-hidden="true">
            {years.map((y, i) => (
              <span key={y} className={i % 2 ? "is-odd" : undefined} style={{ left: `${pos(y)}%` }}>
                {y}
              </span>
            ))}
          </div>
          <ol className="timeline-rows">
            {rows.map((r) => {
              const s = toYear(r.start);
              const e = r.end ? toYear(r.end) + 1 / 12 : nowY;
              return (
                <li key={r.company}>
                  <div className="timeline-label">
                    <span className="timeline-name">
                      <strong>{r.company}</strong>{" "}
                      <span className="timeline-role font-en">{r.role}</span>
                    </span>
                    <span className="muted">
                      {r.start}-{r.end ?? c.present}
                    </span>
                  </div>
                  <div className="timeline-track" aria-hidden="true">
                    <span
                      className={`timeline-bar${r.end ? "" : " is-current"}`}
                      style={{ left: `${pos(s)}%`, width: `${pos(e) - pos(s)}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ol>
        </Reveal>

        <div className="career-grid">
          <Reveal className="card career-cell" index={0}>
            <h3 className="cell-head">
              <FilledIcon name="school" size={18} />
              {c.educationTitle}
            </h3>
            <ul className="edu-list">
              {c.education.map((e) => (
                <li key={e.school}>
                  <strong>{e.school}</strong>
                  {"schoolFr" in e && e.schoolFr ? (
                    <span className="edu-fr" lang="fr">
                      {e.schoolFr}
                    </span>
                  ) : null}
                  <span className="muted">{e.detail}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="card career-cell" index={1}>
            <h3 className="cell-head">
              <FilledIcon name="languages" size={18} />
              {c.languagesTitle}
            </h3>
            <ul className="lang-list">
              {c.languages.map((l) => (
                <li key={l.lang}>
                  <span>{l.lang}</span>
                  <span className="cert font-en">{l.cert}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="card career-cell" index={2}>
            <h3 className="cell-head">
              <FilledIcon name="email" size={18} />
              {c.contactTitle}
            </h3>
            {/* 연락처 디자인 시안 (비교용). 히봉이 고르면 하나만 남기고 선택 칸은 뺍니다. */}
            <div className="cv-picker" role="group" aria-label="연락처 디자인 시안">
              {["1", "2", "3", "4"].map((id) => (
                <button key={id} type="button" className="chip" aria-pressed={cv === id} onClick={() => setCv(id)}>
                  {id}
                </button>
              ))}
            </div>
            {cv === "1" && (
              <ul className="contact-list cv-rows">
                <li>
                  <a className="cv-row" href={t.hero.linkedInUrl} target="_blank" rel="noopener noreferrer" title={c.linkedInLabel}>
                    <span className="cv-key">{c.contact}</span>
                    <span className="cv-val">
                      {c.linkedInLabel}
                      <FilledIcon name="arrowOut" size={16} />
                    </span>
                  </a>
                </li>
                <li>
                  <a className="cv-row" href={`mailto:${c.email}`}>
                    <span className="cv-key">{c.emailLabel}</span>
                    <span className="cv-val">{c.email}</span>
                  </a>
                </li>
              </ul>
            )}
            {cv === "2" && (
              <div className="cv-buttons">
                <a className="cv-btn" href={t.hero.linkedInUrl} target="_blank" rel="noopener noreferrer">
                  <FilledIcon name="linkedin" size={18} />
                  {c.contact}
                  <FilledIcon name="arrowOut" size={16} />
                </a>
                <a className="cv-btn" href={`mailto:${c.email}`}>
                  <FilledIcon name="email" size={18} />
                  {c.email}
                </a>
              </div>
            )}
            {cv === "3" && (
              <div className="cv-tiles">
                <a className="cv-tile" href={t.hero.linkedInUrl} target="_blank" rel="noopener noreferrer">
                  <span className="cv-tile-top">
                    <FilledIcon name="linkedin" size={22} />
                    <FilledIcon name="arrowOut" size={16} />
                  </span>
                  <span className="cv-key">{c.contact}</span>
                  <span className="cv-val">{c.linkedInLabel}</span>
                </a>
                <a className="cv-tile" href={`mailto:${c.email}`}>
                  <span className="cv-tile-top">
                    <FilledIcon name="email" size={22} />
                    <FilledIcon name="arrowOut" size={16} />
                  </span>
                  <span className="cv-key">{c.emailLabel}</span>
                  <span className="cv-val">{c.email}</span>
                </a>
              </div>
            )}
            {cv === "4" && (
              <p className="cv-inline">
                <a className="link" href={t.hero.linkedInUrl} target="_blank" rel="noopener noreferrer">
                  {c.contact}
                  <FilledIcon name="arrowOut" size={15} />
                </a>
                <a className="link" href={`mailto:${c.email}`}>
                  {c.email}
                </a>
              </p>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ===== 푸터 ===== */
export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="footer">
      <div className="container">
        <span className="font-en">
          © {new Date().getFullYear()} {t.home.name}
        </span>
      </div>
    </footer>
  );
}

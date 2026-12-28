import { MouseEvent, type ReactElement, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  CirclePlay,
  AtSign,
  Globe,
  GraduationCap,
  House,
  Languages,
  Layers,
  Receipt,
  Ruler,
  Search,
  Trophy,
  Utensils,
} from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { Reveal, useCountUp, useInView } from "../lib/motion";
import { EventThumb, LearnThumb, Scaled, SiteThumb, WebinarThumb } from "./mockups";

const ICONS = {
  globe: Globe,
  badge: BadgeCheck,
  play: CirclePlay,
  calendar: CalendarDays,
  layers: Layers,
  search: Search,
  ruler: Ruler,
  home: House,
  receipt: Receipt,
  utensils: Utensils,
  trophy: Trophy,
} as const;

/** 대표 프로젝트 카드의 예시 화면 (480x320) */
const THUMBS: Record<string, () => ReactElement> = {
  "global-site": () => <SiteThumb />,
  "learning-platform": () => <LearnThumb />,
  "webinar-platform": () => <WebinarThumb />,
  "event-calendar": () => <EventThumb />,
};

function Icon({ name, size = 40 }: { name: string; size?: number }) {
  const C = ICONS[name as keyof typeof ICONS] ?? Globe;
  return <C size={size} strokeWidth={1.5} aria-hidden="true" className="icon-pop" />;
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
        <p className="hero-meta">
          <span className="hero-role font-en">{h.role}</span>
        </p>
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
                {wi === h.headlineBreakAfter - 1 ? (
                  <br />
                ) : wi < words.length - 1 ? (
                  " "
                ) : null}
              </span>
            ))}
          </span>
        </h1>
        <p className="hero-sub">{h.sub}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">
            {h.ctaProjects}
            <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
          </a>
          <a
            className="btn btn-secondary font-en"
            href={h.linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {h.ctaLinkedIn}
            <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ===== 2. 한눈에 보기 ===== */
function GlanceItem({
  num,
  unit,
  plus,
  label,
  full,
  index,
}: {
  num: number;
  unit: string;
  plus: boolean;
  label: string;
  full: string;
  index: number;
}) {
  const [ref, inView] = useInView<HTMLLIElement>();
  const value = useCountUp(num, inView);
  return (
    <li
      ref={ref}
      className={`glance-item reveal${inView ? " is-in" : ""}`}
      style={{ ["--d" as string]: `${index * 80}ms` }}
    >
      <span className="sr-only">{full}</span>
      <span aria-hidden="true">
        <span className="glance-num">
          {value}
          <span className="unit">{unit}</span>
          {plus ? <span className="plus">+</span> : null}
        </span>
        <span className="glance-label">{label}</span>
      </span>
    </li>
  );
}

export function Glance() {
  const { t } = useLanguage();
  return (
    <section className="section" id="glance" aria-labelledby="glance-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="glance-title" className="section-title">
            {t.glance.title}
          </h2>
        </Reveal>
        <ul className="glance">
          {t.glance.items.map((g, i) => (
            <GlanceItem key={i} index={i} {...g} />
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
                    <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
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

/* ===== 4. 그 밖의 프로젝트 ===== */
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
        <Reveal as="ul" className="other-list">
          {t.otherProjects.items.map((o) => (
            <li key={o.name}>
              <h3 className="other-name">
                {o.name}
                <span className="other-period">{o.period}</span>
              </h3>
              <p>{o.text}</p>
            </li>
          ))}
        </Reveal>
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

/* ===== 6. 개인 프로젝트 ===== */
export function Personal() {
  const { t } = useLanguage();
  const pp = t.personal;
  return (
    <section className="section" id="personal" aria-labelledby="personal-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="personal-title" className="section-title">
            {pp.title}
          </h2>
          <p className="section-lead">{pp.lead}</p>
        </Reveal>
        <ul className="personal-grid">
          {pp.items.map((x, i) => (
            <Reveal as="li" key={x.name} index={i} className="card personal-card">
              <Icon name={x.icon} size={28} />
              <h3 className="personal-name">{x.name}</h3>
              <p className="personal-text">{x.text}</p>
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
                  <Reveal as="li" key={it.idx} className="chat-bubble">
                    <blockquote>
                      <p>
                        <Marked text={it.text} mark={it.mark} />
                      </p>
                    </blockquote>
                  </Reveal>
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
            {years.map((y) => (
              <span key={y} style={{ left: `${pos(y)}%` }}>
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
                    <span>
                      <strong>{r.company}</strong>{" "}
                      <span className="font-en">{r.role}</span>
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
              <GraduationCap size={18} strokeWidth={1.75} aria-hidden="true" />
              {c.educationTitle}
            </h3>
            <ul className="edu-list">
              {c.education.map((e) => (
                <li key={e.school}>
                  <strong>{e.school}</strong>
                  <span className="muted">{e.detail}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="card career-cell" index={1}>
            <h3 className="cell-head">
              <Languages size={18} strokeWidth={1.75} aria-hidden="true" />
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
              <AtSign size={18} strokeWidth={1.75} aria-hidden="true" />
              {c.contactTitle}
            </h3>
            <ul className="contact-list">
              <li>
                <span className="muted">{c.contact}</span>
                <a className="link" href={t.hero.linkedInUrl} target="_blank" rel="noopener noreferrer">
                  {c.linkedInLabel}
                  <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                </a>
              </li>
              <li>
                <span className="muted">{c.emailLabel}</span>
                <a className="link" href={`mailto:${c.email}`}>
                  {c.email}
                </a>
              </li>
            </ul>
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

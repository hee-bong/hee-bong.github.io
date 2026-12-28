import { MouseEvent, useId, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  ChevronDown,
  CirclePlay,
  Globe,
  Layers,
  Ruler,
  Search,
} from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { Reveal, useCountUp, useInView } from "../lib/motion";

const ICONS = {
  globe: Globe,
  badge: BadgeCheck,
  play: CirclePlay,
  calendar: CalendarDays,
  layers: Layers,
  search: Search,
  ruler: Ruler,
} as const;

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
          <span className="hero-name">{h.name}</span>
          <span className="hero-name-en font-en">{h.nameEn}</span>
          <span className="hero-divider" aria-hidden="true" />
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
                {wi < words.length - 1 ? " " : null}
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
const S = {
  brand: { fill: "var(--brand)" },
  page: { fill: "var(--page)" },
  line: { stroke: "var(--brand)", strokeOpacity: 0.35, strokeWidth: 2, fill: "none" },
};

/** 카드 그라데이션 안의 작은 그림. 상세 화면의 그림을 줄인 모양입니다. */
function CardArt({ kind }: { kind: string }) {
  let body = null;
  if (kind === "merge") {
    const dots = [
      [34, 30], [70, 52], [28, 82], [84, 96], [46, 118], [104, 24], [110, 128],
    ];
    body = (
      <>
        {dots.map(([x, y], i) => (
          <line key={`l${i}`} x1={x} y1={y} x2={190} y2={76} style={S.line} />
        ))}
        {dots.map(([x, y], i) => (
          <circle key={`d${i}`} cx={x} cy={y} r={8} style={S.page} />
        ))}
        <rect x={190} y={46} width={100} height={60} rx={18} style={S.brand} />
        <rect x={210} y={66} width={44} height={6} rx={3} style={S.page} />
        <rect x={210} y={80} width={60} height={6} rx={3} style={S.page} opacity={0.6} />
      </>
    );
  } else if (kind === "flow") {
    const xs = [40, 120, 200, 280];
    body = (
      <>
        <line x1={40} y1={76} x2={280} y2={76} style={S.line} />
        {xs.map((x, i) =>
          i === xs.length - 1 ? (
            <circle key={x} cx={x} cy={76} r={20} style={S.brand} />
          ) : (
            <circle key={x} cx={x} cy={76} r={16} style={S.page} />
          ),
        )}
        <path d="M271 76 l6 6 l12 -12" fill="none" stroke="var(--on-brand)" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      </>
    );
  } else if (kind === "filter") {
    const chips = [
      [20, 56],
      [84, 48],
      [140, 64],
      [212, 52],
    ];
    body = (
      <>
        {chips.map(([x, w], i) => (
          <rect key={x} x={x} y={26} width={w} height={22} rx={11} style={i === 1 ? S.brand : S.page} />
        ))}
        {[64, 90, 116].map((y, i) => (
          <rect key={y} x={20} y={y} width={[244, 200, 160][i]} height={16} rx={8} style={S.page} opacity={1 - i * 0.25} />
        ))}
      </>
    );
  } else {
    const cells = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 7; c++) {
        const k = r * 7 + c;
        cells.push(
          <circle
            key={k}
            cx={70 + c * 30}
            cy={28 + r * 30}
            r={k === 16 ? 11 : 6}
            style={k === 16 ? S.brand : S.page}
            opacity={k === 16 ? 1 : [4, 9, 23].includes(k) ? 1 : 0.6}
          />,
        );
      }
    }
    body = <>{cells}</>;
  }
  return (
    <svg className="card-art icon-pop" viewBox="0 0 320 152" focusable="false">
      {body}
    </svg>
  );
}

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
                  <CardArt kind={p.figure} />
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
function PersonalPreview({ kind }: { kind: string }) {
  // 점과 막대로 만든 예시 화면. 실제 데이터가 아닙니다.
  if (kind === "board") {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 28 }}>
        {[0, 1].map((c) => (
          <div key={c} style={{ display: "grid", gap: 8 }}>
            <div className={`pv-bar${c === 0 ? " pv-key" : ""}`} style={{ width: "70%", height: 10 }} />
            <div className="pv-bar" style={{ width: "100%" }} />
            <div className="pv-bar" style={{ width: c ? "60%" : "85%" }} />
            <div className="pv-bar" style={{ width: c ? "80%" : "50%" }} />
          </div>
        ))}
      </div>
    );
  }
  if (kind === "ledger") {
    return (
      <div style={{ display: "grid", gap: 12, marginTop: 28 }}>
        {[64, 40, 82].map((w, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className="pv-dot" style={i === 1 ? { background: "var(--brand)" } : undefined} />
            <div className="pv-bar" style={{ width: `${w}%` }} />
            <div className="pv-bar" style={{ width: 36, marginLeft: "auto" }} />
          </div>
        ))}
      </div>
    );
  }
  if (kind === "meals") {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 20 }}>
        <svg width="76" height="76" viewBox="0 0 76 76" aria-hidden="true" style={{ flex: "none" }}>
          <circle cx="38" cy="38" r="30" fill="none" stroke="var(--hairline)" strokeWidth="8" />
          <circle
            cx="38"
            cy="38"
            r="30"
            fill="none"
            stroke="var(--brand)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="120 189"
            transform="rotate(-90 38 38)"
          />
        </svg>
        <div style={{ display: "grid", gap: 10, flex: 1 }}>
          <div className="pv-bar" style={{ width: "90%" }} />
          <div className="pv-bar" style={{ width: "65%" }} />
          <div className="pv-bar" style={{ width: "78%" }} />
        </div>
      </div>
    );
  }
  // dashboard
  const cells = Array.from({ length: 28 }, (_, i) => i);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(14, 1fr)",
        gap: 5,
        marginTop: 34,
      }}
    >
      {cells.map((i) => (
        <span
          key={i}
          style={{
            aspectRatio: "1 / 1",
            borderRadius: 3,
            background: i === 19 ? "var(--brand)" : "var(--hairline)",
            opacity: i === 19 ? 1 : [0.35, 0.7, 1, 0.5][i % 4],
          }}
        />
      ))}
    </div>
  );
}

export function Personal() {
  const { t } = useLanguage();
  return (
    <section className="section" id="personal" aria-labelledby="personal-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="personal-title" className="section-title">
            {t.personal.title}
          </h2>
          <p className="section-lead">{t.personal.description}</p>
        </Reveal>
        <ul className="personal-grid">
          {t.personal.items.map((p, i) => (
            <Reveal as="li" key={p.name} index={i} className="card personal-card">
              <div className="personal-preview">
                <span className="example-tag">{t.figures.example}</span>
                <div aria-hidden="true">
                  <PersonalPreview kind={p.preview} />
                </div>
              </div>
              <h3 className="personal-name font-en-auto">{p.name}</h3>
              <p className="personal-text">{p.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ===== 7. 동료의 이야기 ===== */
function FeedbackItem({ text, year }: { text: string; year: string }) {
  const { t } = useLanguage();
  return (
    <li className="card feedback-card">
      <blockquote>
        <p>{text}</p>
      </blockquote>
      <p className="feedback-meta">
        <span>{t.feedback.anonymous}</span>
        <span>{year}</span>
      </p>
    </li>
  );
}

export function Feedback() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const moreId = useId();
  const featured = t.featuredFeedback.map((i) => t.feedbackData[i]).filter(Boolean);
  const rest = t.feedbackData.filter((_, i) => !t.featuredFeedback.includes(i));

  return (
    <section className="section" id="feedback" aria-labelledby="feedback-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="feedback-title" className="section-title">
            {t.feedback.title}
          </h2>
        </Reveal>
        <Reveal as="ul" className="feedback-list">
          {featured.map((f, i) => (
            <FeedbackItem key={i} text={f.feedback} year={f.date} />
          ))}
        </Reveal>
        {open && (
          <ul className="feedback-list" id={moreId} style={{ marginTop: 16 }}>
            {rest.map((f, i) => (
              <FeedbackItem key={i} text={f.feedback} year={f.date} />
            ))}
          </ul>
        )}
        <button
          type="button"
          className="btn btn-secondary feedback-toggle"
          aria-expanded={open}
          aria-controls={moreId}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? t.feedback.less : `${t.feedback.more} (${rest.length})`}
          <ChevronDown
            size={18}
            strokeWidth={2}
            aria-hidden="true"
            style={{ transform: open ? "rotate(180deg)" : "none" }}
          />
        </button>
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
            <h3>{c.educationTitle}</h3>
            <p>{c.education}</p>
          </Reveal>
          <Reveal className="card career-cell" index={1}>
            <h3>{c.languagesTitle}</h3>
            <ul>
              {c.languages.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="card career-cell" index={2}>
            <h3>{c.contactTitle}</h3>
            <a
              className="btn btn-primary font-en"
              href={t.hero.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ marginTop: 4 }}
            >
              {c.contact}
              <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
            </a>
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
        <span className="footer-mark" aria-hidden="true">
          ✱
        </span>
        <span className="font-en">
          © {new Date().getFullYear()} {t.home.name}
        </span>
      </div>
    </footer>
  );
}

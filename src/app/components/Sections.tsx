import { MouseEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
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
const C = {
  win: { fill: "var(--page)", stroke: "var(--hairline)", strokeWidth: 1 },
  gray: { fill: "var(--surface)" },
  line: { fill: "var(--hairline)" },
  brand: { fill: "var(--brand)" },
};

/**
 * 카드 그라데이션 안의 작은 화면 그림. 같은 크기의 흰 창 안에
 * 회색 도형과 초록 강조 한 곳만 씁니다. 실제 데이터가 아닌 모양입니다.
 */
function CardArt({ kind }: { kind: string }) {
  // 창: x 40, y 14, 240 x 124
  let body = null;
  if (kind === "merge") {
    // 하나의 사이트, 네 가지 언어: 언어 탭 하나가 선택된 창
    body = (
      <>
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={58 + i * 36} y={30} width={30} height={14} rx={7} style={i === 0 ? C.brand : C.gray} />
        ))}
        <rect x={58} y={58} width={120} height={10} rx={5} style={C.line} />
        <rect x={58} y={76} width={84} height={8} rx={4} style={C.gray} />
        {[0, 1, 2].map((i) => (
          <rect key={`c${i}`} x={58 + i * 70} y={96} width={62} height={28} rx={8} style={C.gray} />
        ))}
      </>
    );
  } else if (kind === "flow") {
    // 탐색, 제출, 검토, 인증: 마지막 단계가 끝난 흐름
    const xs = [82, 134, 186, 238];
    body = (
      <>
        <rect x={82} y={53} width={156} height={2} rx={1} style={C.line} />
        {xs.map((x, i) => (
          <circle key={x} cx={x} cy={54} r={i === 3 ? 13 : 9} style={i === 3 ? C.brand : C.gray} />
        ))}
        <path d="M232.5 54 l4 4 l7.5 -8" fill="none" stroke="var(--on-brand)" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
        <rect x={58} y={88} width={150} height={10} rx={5} style={C.line} />
        <rect x={58} y={106} width={104} height={8} rx={4} style={C.gray} />
      </>
    );
  } else if (kind === "filter") {
    // 필터 칩과 영상 목록
    const chips = [[58, 40], [104, 52], [162, 36], [204, 44]];
    body = (
      <>
        {chips.map(([x, w], i) => (
          <rect key={x} x={x} y={28} width={w} height={14} rx={7} style={i === 1 ? C.brand : C.gray} />
        ))}
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={58 + i * 70} y={54} width={62} height={44} rx={8} style={C.gray} />
            <path d={`M${85 + i * 70} 69 l10 7 l-10 7 z`} style={C.line} />
            <rect x={58 + i * 70} y={106} width={44} height={7} rx={3.5} style={C.line} />
          </g>
        ))}
      </>
    );
  } else {
    // 날짜를 고르는 작은 달력과 행사 목록
    const cells = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 7; c++) {
        const k = r * 7 + c;
        cells.push(
          <rect key={k} x={58 + c * 18} y={30 + r * 24} width={14} height={14} rx={4} style={k === 17 ? C.brand : C.gray} />,
        );
      }
    }
    body = (
      <>
        {cells}
        <rect x={194} y={30} width={2} height={86} rx={1} style={C.line} />
        <rect x={206} y={32} width={56} height={10} rx={5} style={C.line} />
        <rect x={206} y={52} width={44} height={8} rx={4} style={C.gray} />
        <rect x={206} y={68} width={50} height={8} rx={4} style={C.gray} />
      </>
    );
  }
  return (
    <svg className="card-art icon-pop" viewBox="0 0 320 152" focusable="false">
      <rect x={40} y={14} width={240} height={124} rx={16} style={C.win} />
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

/* ===== 7. 동료의 이야기 ===== */
// 메시지 앱처럼 연도별로 묶은 말풍선. 스크롤하면 하나씩 나타납니다.
export function Feedback() {
  const { t } = useLanguage();
  const groups: { year: string; items: string[] }[] = [];
  for (const f of t.feedbackData) {
    const last = groups[groups.length - 1];
    if (last && last.year === f.date) last.items.push(f.feedback);
    else groups.push({ year: f.date, items: [f.feedback] });
  }

  return (
    <section className="section" id="feedback" aria-labelledby="feedback-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="feedback-title" className="section-title">
            {t.feedback.title}
          </h2>
        </Reveal>
        <div className="chat">
          {groups.map((g) => (
            <div className="chat-group" key={g.year}>
              <Reveal as="p" className="chat-date">
                {g.year}
              </Reveal>
              <p className="chat-sender">{t.feedback.anonymous}</p>
              <ul className="chat-list">
                {g.items.map((text, i) => (
                  <Reveal as="li" key={i} className="chat-bubble">
                    <blockquote>
                      <p>{text}</p>
                    </blockquote>
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>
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
            <p className="contact-email">
              <a className="link" href={`mailto:${c.email}`}>
                {c.email}
              </a>
            </p>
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

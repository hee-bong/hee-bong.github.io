import { useLanguage } from "../../contexts/LanguageContext";

/** 대표 프로젝트 카드 안의 작은 화면. 예시 문구만 쓰고, 강조색은 한 곳에만 씁니다. */
function Window({ children }: { children: React.ReactNode }) {
  return (
    <div className="mini icon-pop" aria-hidden="true">
      <div className="mini-bar">
        <span className="mini-addr" />
      </div>
      <div className="mini-body">{children}</div>
    </div>
  );
}

function Check() {
  return (
    <svg width="9" height="9" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SiteMini() {
  const { t } = useLanguage();
  const m = t.mini.site;
  return (
    <Window>
      <div className="mini-nav">
        <span className="mini-logo" />
        <span className="mini-navlinks">
          {m.nav.map((n) => (
            <span key={n}>{n}</span>
          ))}
        </span>
        <span className="mini-pill">{m.lang}</span>
      </div>
      <div className="mini-pop">
        {m.langs.map((l, i) => (
          <span key={l} className={i === 0 ? "is-on" : ""}>
            {l}
            {i === 0 ? <Check /> : null}
          </span>
        ))}
      </div>
      <p className="mini-h">{m.title}</p>
      <div className="mini-cards">
        {m.products.map((p) => (
          <span key={p}>
            <i />
            {p}
          </span>
        ))}
      </div>
    </Window>
  );
}

function LearnMini() {
  const { t } = useLanguage();
  const m = t.mini.learn;
  return (
    <Window>
      <div className="mini-row-head">
        <p className="mini-h">{m.title}</p>
        <span className="mini-badge">{m.badge}</span>
      </div>
      <ul className="mini-steps">
        {m.steps.map((s, i) => (
          <li key={s} className={i === m.steps.length - 1 ? "is-key" : ""}>
            <span className="dot">
              <Check />
            </span>
            <span>{s}</span>
            <span className="muted">{m.done}</span>
          </li>
        ))}
      </ul>
    </Window>
  );
}

function WebinarMini() {
  const { t } = useLanguage();
  const m = t.mini.webinar;
  return (
    <Window>
      <div className="mini-chips">
        {m.chips.map((c, i) => (
          <span key={c} className={i === 0 ? "is-on" : ""}>
            {c}
          </span>
        ))}
      </div>
      <div className="mini-videos">
        {m.items.map((it) => (
          <span key={it.title}>
            <i>
              <svg width="10" height="10" viewBox="0 0 24 24">
                <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
              </svg>
            </i>
            <b>{it.title}</b>
            <em>{it.meta}</em>
          </span>
        ))}
      </div>
    </Window>
  );
}

function EventMini() {
  const { t } = useLanguage();
  const m = t.mini.event;
  const days = Array.from({ length: 21 }, (_, i) => i + 1);
  return (
    <Window>
      <div className="mini-cal">
        <div>
          <p className="mini-h">{m.month}</p>
          <div className="mini-grid">
            {m.weekdays.map((w) => (
              <span key={w} className="wd">
                {w}
              </span>
            ))}
            {days.map((d) => (
              <span key={d} className={d === m.selected ? "is-on" : ""}>
                {d}
              </span>
            ))}
          </div>
        </div>
        <ul className="mini-events">
          {m.items.map((e) => (
            <li key={e.title}>
              <span className="muted">{e.time}</span>
              <span>{e.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </Window>
  );
}

export function CardArt({ kind }: { kind: string }) {
  if (kind === "merge") return <SiteMini />;
  if (kind === "flow") return <LearnMini />;
  if (kind === "filter") return <WebinarMini />;
  return <EventMini />;
}

import { useMemo, useState } from "react";
import { useLanguage } from "../../contexts/LanguageContext";

/** 하나의 사이트를 네 가지 언어로: 언어 탭을 누르면 선택이 바뀌는 예시 화면 */
export function MergeFigure() {
  const { t } = useLanguage();
  const f = t.figures.merge;
  const [lang, setLang] = useState(0);
  return (
    <figure className="fig-panel">
      <span className="example-tag">{t.figures.example}</span>
      <div className="seg" role="group" aria-label={f.caption} style={{ marginTop: 14 }}>
        {f.languages.map((l, i) => (
          <button type="button" key={l} className="chip" aria-pressed={lang === i} onClick={() => setLang(i)}>
            {l}
          </button>
        ))}
      </div>
      <div className="mock" aria-hidden="true">
        <span className="mock-line" style={{ width: "46%" }} />
        <span className="mock-line soft" style={{ width: "30%" }} />
        <div className="mock-tiles">
          <span />
          <span />
          <span />
        </div>
      </div>
      <figcaption className="figure-caption">{f.caption}</figcaption>
    </figure>
  );
}

/** 탐색, 제출, 검토, 인증 네 단계 흐름 */
export function FlowFigure() {
  const { t } = useLanguage();
  const f = t.figures.flow;
  return (
    <figure className="fig-panel">
      <ol className="fig-flow" aria-label={f.caption}>
        {f.steps.map((s, i) => (
          <li key={s} className={i === f.steps.length - 1 ? "is-key" : ""}>
            <span className="step-dot" aria-hidden="true">
              {i === f.steps.length - 1 ? (
                <svg width="20" height="20" viewBox="0 0 24 24">
                  <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                i + 1
              )}
            </span>
            <span>{s}</span>
          </li>
        ))}
      </ol>
      <figcaption className="figure-caption">{f.caption}</figcaption>
    </figure>
  );
}

/** 필터를 고르면 목록이 좁혀지는 예시 화면 */
export function FilterFigure() {
  const { t } = useLanguage();
  const f = t.figures.filter;
  const [sel, setSel] = useState<Record<string, string | null>>({});

  const items = useMemo(
    () =>
      f.items.filter((it) =>
        f.groups.every((g) => {
          const v = sel[g.key];
          return !v || (it as Record<string, string>)[g.key] === v;
        }),
      ),
    [sel, f],
  );

  return (
    <figure className="fig-panel">
      <div className="fig-filter">
        <span className="example-tag">
          {t.figures.example}
        </span>
        <div className="filter-groups" style={{ marginTop: 14 }}>
          {f.groups.map((g) => (
            <div
              className="filter-group"
              key={g.key}
              role="group"
              aria-label={g.label}
            >
              <span className="filter-group-label" aria-hidden="true">
                {g.label}
              </span>
              <button
                type="button"
                className="chip"
                aria-pressed={!sel[g.key]}
                onClick={() => setSel((s) => ({ ...s, [g.key]: null }))}
              >
                {f.all}
              </button>
              {g.options.map((o) => (
                <button
                  type="button"
                  key={o}
                  className="chip"
                  aria-pressed={sel[g.key] === o}
                  onClick={() =>
                    setSel((s) => ({ ...s, [g.key]: s[g.key] === o ? null : o }))
                  }
                >
                  {o}
                </button>
              ))}
            </div>
          ))}
        </div>
        <ul className="filter-results" aria-live="polite">
          {items.length === 0 ? (
            <li>
              <span className="muted">{f.empty}</span>
            </li>
          ) : (
            items.map((it) => (
              <li key={it.title}>
                <span className="thumb" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24">
                    <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
                  </svg>
                </span>
                <span className="filter-text">
                  <span>{it.title}</span>
                  <span className="muted">
                    {it.field}, {it.product}, {it.region}, {it.level}
                  </span>
                </span>
              </li>
            ))
          )}
        </ul>
      </div>
      <figcaption className="figure-caption">{f.caption}</figcaption>
    </figure>
  );
}

/** 날짜를 누르면 행사 목록이 바뀌는 예시 캘린더 */
export function CalendarFigure() {
  const { t } = useLanguage();
  const f = t.figures.calendar;
  const [day, setDay] = useState<number>(f.events[0].day);
  const offset = 2; // 예시 달의 1일이 놓이는 요일
  const days = 30;
  const eventDays = new Set(f.events.map((e) => e.day));
  const list = f.events.filter((e) => e.day === day);

  const cells: (number | null)[] = [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];

  return (
    <figure className="fig-panel">
      <div className="fig-cal">
        <div>
          <span className="example-tag">
            {t.figures.example}
          </span>
          <div className="cal-grid" style={{ marginTop: 14 }} role="group" aria-label={f.caption}>
            {f.weekdays.map((w) => (
              <span className="cal-weekday" key={w} aria-hidden="true">
                {w}
              </span>
            ))}
            {cells.map((d, i) =>
              d === null ? (
                <span key={`e${i}`} aria-hidden="true" />
              ) : (
                <button
                  type="button"
                  key={d}
                  className={`cal-day${eventDays.has(d) ? " has-event" : ""}`}
                  aria-pressed={day === d}
                  aria-label={`${d}${f.dayLabel}`}
                  onClick={() => setDay(d)}
                >
                  {d}
                </button>
              ),
            )}
          </div>
        </div>
        <div className="cal-list" aria-live="polite">
          <h4>
            {day}
            {f.dayLabel}
          </h4>
          <ul>
            {list.length === 0 ? (
              <li className="muted">{f.empty}</li>
            ) : (
              list.map((e) => <li key={e.title}>{e.title}</li>)
            )}
          </ul>
        </div>
      </div>
      <figcaption className="figure-caption">{f.caption}</figcaption>
    </figure>
  );
}

export function ProjectFigure({ kind }: { kind: string }) {
  if (kind === "merge") return <MergeFigure />;
  if (kind === "flow") return <FlowFigure />;
  if (kind === "filter") return <FilterFigure />;
  if (kind === "calendar") return <CalendarFigure />;
  return null;
}

import { useMemo, useState } from "react";
import { useLanguage } from "../../contexts/LanguageContext";

/** 흩어진 점들이 하나의 구조로 모이는 도식 */
export function MergeFigure() {
  const { t } = useLanguage();
  const f = t.figures.merge;
  // 왼쪽에 흩어진 점 (나라와 제품마다 따로 있던 사이트)
  const dots = [
    [36, 28], [78, 52], [30, 86], [92, 104], [54, 134], [20, 150], [104, 18], [70, 168], [118, 146],
  ];
  const cx = 300;
  const cy = 96;
  return (
    <figure>
      <svg
        className="fig-merge"
        viewBox="0 0 480 192"
        role="img"
        aria-label={f.caption}
      >
        {dots.map(([x, y], i) => (
          <line
            key={`l${i}`}
            x1={x}
            y1={y}
            x2={cx - 56}
            y2={cy}
            stroke="var(--hairline)"
            strokeWidth="1.5"
          />
        ))}
        {dots.map(([x, y], i) => (
          <circle key={`d${i}`} cx={x} cy={y} r="9" fill="var(--text-secondary)" opacity="0.55" />
        ))}
        <rect x={cx - 56} y={cy - 40} width="168" height="80" rx="22" fill="var(--brand)" />
        <text
          x={cx + 28}
          y={cy + 6}
          textAnchor="middle"
          fill="var(--on-brand)"
          fontSize="17"
          fontWeight="700"
        >
          {f.center}
        </text>
      </svg>
      <figcaption className="figure-caption">{f.caption}</figcaption>
    </figure>
  );
}

/** 탐색, 제출, 검토, 인증 네 단계 흐름 */
export function FlowFigure() {
  const { t } = useLanguage();
  const f = t.figures.flow;
  return (
    <figure>
      <ol className="fig-flow" aria-label={f.caption}>
        {f.steps.map((s, i) => (
          <li key={s} className={i === f.steps.length - 1 ? "is-key" : ""}>
            <span className="step-dot" aria-hidden="true">
              {i + 1}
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
    <figure>
      <div className="fig-filter">
        <span className="example-tag" style={{ background: "var(--surface)" }}>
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
                <span>{it.title}</span>
                <span>
                  {it.field}, {it.product}, {it.region}, {it.level}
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
    <figure>
      <div className="fig-cal">
        <div>
          <span className="example-tag" style={{ background: "var(--surface)" }}>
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

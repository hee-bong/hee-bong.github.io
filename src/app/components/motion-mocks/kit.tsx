/**
 * 움직이는 예시 화면에서 같이 쓰는 작은 부품.
 * 장면은 시간(t)만 보고 무엇이 보일지 정하고, 나타나고 사라지는 부드러움은 CSS(.mm-fx)가 맡습니다.
 */
import type { CSSProperties, ReactNode } from "react";
import { Check } from "../mockups/icons";
import type { SceneDef, SceneProps } from "./Stage";

/** 장면 정의. 한 바퀴는 완성 시각 + 2.2초(완성된 장면에서 멈춤), 최소 4초. */
export function scene(done: number, alt: string, render: (p: SceneProps) => ReactNode): SceneDef {
  return { loop: Math.max(4000, done + 2200), done, alt, render };
}

/** at 이후면 true */
export const on = (t: number, at: number) => t >= at;

/** 나타나기: on이 true가 되면 아래에서 올라오며 보입니다. */
export function Fx({
  show,
  children,
  className = "",
  style,
  as: As = "div",
}: {
  show: boolean;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  as?: "div" | "span" | "li";
}) {
  return (
    <As className={`mm-fx${show ? " is-on" : ""} ${className}`} style={style}>
      {children}
    </As>
  );
}

/** 누를 수 있는 버튼. down이면 살짝 눌린 모습, accent면 그 장면의 강조 한 곳. */
export function Btn({
  children,
  kind = "secondary",
  down = false,
  accent = false,
  off = false,
  className = "",
}: {
  children: ReactNode;
  kind?: "primary" | "secondary" | "quiet";
  down?: boolean;
  accent?: boolean;
  off?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`mk-btn ${accent ? "mk-accent mm-accent-btn" : `mk-btn--${kind}`} mm-press${down ? " is-down" : ""}${off ? " mm-off" : ""} ${className}`}
    >
      {children}
    </span>
  );
}

/** 하나만 고르는 칸. sel은 지금 고른 칸, down은 지금 눌리는 칸. */
export function Seg({
  options,
  sel,
  down = -1,
  accent = false,
}: {
  options: string[];
  sel: number;
  down?: number;
  accent?: boolean;
}) {
  return (
    <span className="mm-seg">
      {options.map((o, i) => (
        <span
          key={o}
          className={`mm-seg-item mm-press${i === down ? " is-down" : ""}${i === sel ? (accent ? " is-sel mk-accent" : " is-sel") : ""}`}
        >
          {o}
        </span>
      ))}
    </span>
  );
}

/** 켜고 끄는 스위치 */
export function Toggle({ value, label }: { value: boolean; label: string }) {
  return (
    <span className="mm-toggle-row">
      <span className="mk-body">{label}</span>
      <span className="mm-toggle" data-on={value || undefined}>
        <span className="mm-toggle-knob" />
      </span>
    </span>
  );
}

/** 작은 브라우저 창 */
export function Win({
  children,
  className = "",
  style,
  label,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  label?: string;
}) {
  return (
    <div className={`mm-win mk-card ${className}`} style={style}>
      {/* 주소 없이 창 모양만. 이름이 필요한 장면만 label을 넘깁니다. */}
      <div className="mm-win-bar">
        <span className="mm-win-dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        {label && <span className="mk-meta mk-num">{label}</span>}
      </div>
      <div className="mm-win-body">{children}</div>
    </div>
  );
}

/** 상태 표시 (색만이 아니라 글자로도) */
export function Pill({ children, strong = false, accent = false }: { children: ReactNode; strong?: boolean; accent?: boolean }) {
  return <span className={`mm-pill${strong ? " is-strong" : ""}${accent ? " mk-accent" : ""}`}>{children}</span>;
}

/** 체크 표시가 붙는 한 줄 */
export function CheckLine({ done, children, meta }: { done: boolean; children: ReactNode; meta?: ReactNode }) {
  return (
    <span className="mm-checkline" data-done={done || undefined}>
      <span className="mm-dot">{done && <Check size={12} aria-hidden />}</span>
      <span className="mk-body">{children}</span>
      {meta && <span className="mk-meta mm-checkline-meta">{meta}</span>}
    </span>
  );
}

/** 말풍선 */
export function Bubble({
  show,
  me = false,
  who,
  children,
  accent = false,
}: {
  show: boolean;
  me?: boolean;
  who?: string;
  children: ReactNode;
  accent?: boolean;
}) {
  return (
    <Fx show={show} className={`mm-bubble-row${me ? " is-me" : ""}`}>
      {who && <span className="mk-meta mm-who">{who}</span>}
      <span className={`mm-bubble mk-body${accent ? " mk-accent" : ""}`}>{children}</span>
    </Fx>
  );
}

/** 휴대폰 틀 */
export function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mm-phone ${className}`}>
      <div className="mm-phone-screen">{children}</div>
    </div>
  );
}

/** 예시 값이라는 작은 표시 */
export function Sample({ children = "예시 값" }: { children?: ReactNode }) {
  return <span className="mk-meta mm-sample-note">{children}</span>;
}

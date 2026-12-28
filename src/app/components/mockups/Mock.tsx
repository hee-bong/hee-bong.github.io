/**
 * 예시 화면(목업) 공통 컴포넌트.
 * 네 프로젝트의 썸네일(480x320)과 상세 화면(960x600)이 모두 이 부품만 씁니다.
 */
import type { CSSProperties, ReactNode } from "react";
import { Check, ChevronDown, Search, type LucideIcon } from "lucide-react";
import "./mock.css";

export type MockTheme = "light" | "dark" | "system";

const SAMPLE = "예시 화면";
export const MOCK_CAPTION = "이해를 돕기 위해 새로 만든 예시 화면입니다.";

/** 선 아이콘. 굵기 1.5px, 크기 16px 또는 20px만 씁니다. */
export function Icon({ as: As, size = 16, label }: { as: LucideIcon; size?: 16 | 20; label?: string }) {
  return (
    <As
      className="mk-icon"
      size={size}
      strokeWidth={1.5}
      absoluteStrokeWidth
      aria-hidden={label ? undefined : true}
      aria-label={label}
    />
  );
}

/** 브라우저 창. 위쪽 바 36px, 가운데 주소, 배지는 상세 화면에서 오른쪽, 썸네일에서 왼쪽. */
export function BrowserWindow({
  badge = "right",
  children,
  style,
}: {
  badge?: "left" | "right";
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <div className="mk-window" style={style}>
      <div className={`mk-bar mk-bar--badge-${badge}`}>
        <span className="mk-address mk-num">example.com</span>
        <span className="mk-sample">{SAMPLE}</span>
      </div>
      <div className="mk-page">{children}</div>
    </div>
  );
}

/** 상세 화면: 960x600, 사방 48px, 아래에 캡션. aside가 있으면 창 왼쪽에 둡니다(1번 통합 전). */
export function DetailCanvas({
  theme = "system",
  label,
  aside,
  windowTitle,
  overlay,
  children,
}: {
  theme?: MockTheme;
  label: string;
  aside?: ReactNode;
  windowTitle?: string;
  overlay?: ReactNode;
  children: ReactNode;
}) {
  const win = (
    <div className="mk-win-wrap">
      <BrowserWindow badge="right">{children}</BrowserWindow>
      {overlay}
    </div>
  );
  return (
    <figure className="mk mk-figure mk-figure--detail" data-mock-theme={theme === "system" ? undefined : theme}>
      <div className={`mk-canvas mk-canvas--detail${aside ? " mk-canvas--split" : ""}`} role="img" aria-label={label}>
        {aside ? (
          <>
            <div className="mk-aside" data-mk-hide-narrow>
              {aside}
            </div>
            <div className="mk-split-main">
              {windowTitle && <p className="mk-split-title mk-meta">{windowTitle}</p>}
              {win}
            </div>
          </>
        ) : (
          win
        )}
      </div>
      <figcaption className="mk-caption">{MOCK_CAPTION}</figcaption>
    </figure>
  );
}

/** 썸네일: 480x320, 왼쪽과 위 28px, 창의 오른쪽과 아래는 잘립니다. */
export function ThumbCanvas({
  theme = "system",
  label,
  children,
}: {
  theme?: MockTheme;
  label: string;
  children: ReactNode;
}) {
  return (
    <div
      className="mk mk-canvas mk-canvas--thumb"
      data-mock-theme={theme === "system" ? undefined : theme}
      role="img"
      aria-label={label}
    >
      <BrowserWindow badge="left">{children}</BrowserWindow>
    </div>
  );
}

/** 서비스 내비게이션: 서비스 이름, 메뉴 3~4개, 현재 메뉴, 오른쪽 버튼. */
export function MockNav({
  items,
  current,
  action,
}: {
  items: string[];
  current: string;
  action?: ReactNode;
}) {
  return (
    <div className="mk-nav">
      {/* 서비스 이름 자리: 글자 대신 무채색 로고 모양만 둡니다. 예시라는 표시는 위쪽 배지가 맡습니다. */}
      <span className="mk-logo" aria-hidden="true">
        <i />
        <i />
      </span>
      <ul className="mk-menu">
        {items.map((m) => (
          <li key={m} aria-current={m === current ? "page" : undefined}>
            {m}
          </li>
        ))}
      </ul>
      {action && <div className="mk-nav-end">{action}</div>}
    </div>
  );
}

export function Button({
  kind = "secondary",
  icon,
  children,
}: {
  kind?: "primary" | "secondary" | "quiet";
  icon?: LucideIcon;
  children: ReactNode;
}) {
  return (
    <span className={`mk-btn mk-btn--${kind}`}>
      {icon && <Icon as={icon} />}
      {children}
    </span>
  );
}

export function Chip({
  selected = false,
  accent = false,
  children,
}: {
  selected?: boolean;
  accent?: boolean;
  children: ReactNode;
}) {
  return (
    <span className={`mk-chip${accent ? " mk-chip--accent" : ""}`} aria-pressed={selected}>
      {selected && <Icon as={Check} />}
      {children}
    </span>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="mk-tag">{children}</span>;
}

export type StatusKind = "live" | "upcoming" | "ended";
export function Status({ kind, children }: { kind: StatusKind; children: ReactNode }) {
  return <span className={`mk-status mk-status--${kind}`}>{children}</span>;
}

export function SearchField({ placeholder, value }: { placeholder: string; value?: string }) {
  return (
    <div className="mk-field" data-filled={value ? "true" : undefined}>
      <Icon as={Search} />
      <span>{value ?? placeholder}</span>
    </div>
  );
}

export function Select({
  label,
  value,
  active = false,
}: {
  label: string;
  value: string;
  active?: boolean;
}) {
  return (
    <span className="mk-select" data-active={active ? "true" : undefined}>
      <span className="mk-meta">{label}</span>
      <span>{value}</span>
      <Icon as={ChevronDown} />
    </span>
  );
}

export function CheckItem({ checked = false, children }: { checked?: boolean; children: ReactNode }) {
  return (
    <li className="mk-check" aria-checked={checked}>
      <span className="mk-box">{checked && <Check size={12} strokeWidth={2} aria-hidden="true" />}</span>
      {children}
    </li>
  );
}

/** 목록 행: 앞(날짜 등), 가운데(제목과 보조 정보), 뒤(상태 등). compact는 40px 한 줄. */
export function ListRow({
  lead,
  leadSub,
  title,
  meta,
  end,
  selected = false,
  compact = false,
}: {
  lead?: ReactNode;
  leadSub?: ReactNode;
  title: ReactNode;
  meta?: ReactNode;
  end?: ReactNode;
  selected?: boolean;
  compact?: boolean;
}) {
  return (
    <li className={`mk-row${compact ? " mk-row--compact" : ""}`} aria-selected={selected}>
      <div className="mk-row-lead">
        {lead && <span className="mk-section mk-num">{lead}</span>}
        {leadSub && <span className="mk-meta">{leadSub}</span>}
      </div>
      <div className="mk-row-main">
        <span className="mk-body">{title}</span>
        {meta && <span className="mk-meta">{meta}</span>}
      </div>
      <div className="mk-row-end">{end}</div>
    </li>
  );
}

/** 사진이 들어갈 자리: 무채색 면과 제목 글자. */
export function Poster({ title, sub, height }: { title: string; sub?: string; height: number }) {
  return (
    <div className="mk-poster" style={{ height }}>
      <span className="mk-poster-title">{title}</span>
      {sub && <span className="mk-meta">{sub}</span>}
    </div>
  );
}

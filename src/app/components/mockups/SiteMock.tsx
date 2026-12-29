/**
 * 프로젝트 1. 흩어진 해외 사이트 통합.
 * 강조할 한 지점: 큰 창의 국가별 안내 영역 (연한 강조 면은 이 영역 하나뿐).
 * 국가별 내용은 접속 위치에 따라 자동으로 바뀝니다. 국가 선택 버튼, 지도, 지구본, 국기는 쓰지 않습니다.
 */
import { ArrowRight, Check, ChevronDown, Languages, Layers, MapPin } from "./icons";
import { Button, DetailCanvas, Icon, MockNav, type MockTheme, ThumbCanvas } from "./Mock";
import "./site-mock.css";
import { MOCK_TEXT, useMockText } from "./text";

const LANGS = ["한국어", "English", "日本語", "Español"];

/**
 * 통합 전: 배치가 제각각인 작은 창 8개. 창마다 이름과 언어, 문의 창구가 달랐다는 것을 작은 표시로 보여 줍니다.
 * 글자 대신 회색 막대를 쓰는 곳은 이 창들의 본문뿐입니다. 이름과 표시는 text.ts에 언어별로 있습니다.
 */
const LAYOUTS = ["hero", "split", "list", "grid", "side", "banner", "cols", "stack"] as const;

function MiniWindow({ layout, name, tags }: { layout: string; name: string; tags: string[] }) {
  return (
    <div className={`st-mini st-mini--${layout}`}>
      <div className="st-mini-bar" />
      <div className="st-mini-head">
        <span className="st-mini-name">{name}</span>
        <span className="st-mini-tags">
          {tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </span>
      </div>
      <div className="st-mini-body" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

function Before() {
  const s = useMockText().site;
  return (
    <div className="st-before">
      <p className="mk-meta st-before-title">{s.beforeTitle}</p>
      <div className="st-before-grid">
        {s.before.map((m, k) => (
          <MiniWindow key={m.name} layout={LAYOUTS[k]} name={m.name} tags={m.tags} />
        ))}
      </div>
      <span className="st-arrow">
        <Icon as={ArrowRight} size={20} />
      </span>
    </div>
  );
}

function LangMenu() {
  const sel = useMockText().site.langSelected;
  return (
    <ul className="st-lang-menu mk-card">
      {LANGS.map((l, i) => (
        <li key={l} aria-selected={i === sel}>
          <span>{l}</span>
          {i === sel && <Icon as={Check} />}
        </li>
      ))}
    </ul>
  );
}

function LangButton() {
  const sel = useMockText().site.langSelected;
  return (
    <span className="mk-btn mk-btn--secondary st-lang-btn" aria-expanded="true">
      <Icon as={Languages} />
      {LANGS[sel]}
      <Icon as={ChevronDown} />
    </span>
  );
}

function RegionNotice({ big = false }: { big?: boolean }) {
  const s = useMockText().site;
  return (
    <div className={`st-notice mk-accent${big ? " st-notice--big" : ""}`}>
      <span className="st-notice-head">
        <Icon as={MapPin} />
        <span className="mk-section">{s.noticeHead}</span>
      </span>
      <p className="mk-body">{s.noticeBody}</p>
      {big && <span className="mk-body st-notice-link">{s.noticeLink}</span>}
    </div>
  );
}

export const SITE_ALT = MOCK_TEXT.ko.site.alt;

export function SiteDetail({ theme }: { theme?: MockTheme }) {
  const s = useMockText().site;
  return (
    <DetailCanvas
      theme={theme}
      label={s.alt}
      aside={<Before />}
      windowTitle={s.afterTitle}
      overlay={
        <div className="st-overlay mk-card" data-mk-overlay>
          <span className="mk-section">{s.overlayHead}</span>
          <p className="mk-body">{s.overlayBody}</p>
        </div>
      }
    >
      <MockNav
        items={s.nav}
        current={s.current}
        action={
          <>
            <span className="st-lang-anchor">
              <LangButton />
              <LangMenu />
            </span>
            <span data-mk-hide-narrow>
              <Button kind="primary">{s.start}</Button>
            </span>
          </>
        }
      />
      <div className="st-body">
        <div className="st-hero">
          <h3 className="mk-title">{s.heroTitle}</h3>
          <p className="mk-body st-sub">{s.heroSub}</p>
        </div>
        <ul className="st-products" data-mk-stack>
          {s.products.map((p) => (
            <li key={p.name} className="mk-card st-product">
              <Icon as={Layers} size={20} />
              <span className="mk-section">{p.name}</span>
              <span className="mk-body st-sub">{p.text}</span>
            </li>
          ))}
        </ul>
        <div className="st-bottom" data-mk-stack>
          <div className="st-links">
            <span className="mk-section">{s.contact}</span>
            <span className="mk-link mk-body">{s.contactSales}</span>
            <span className="mk-link mk-body">{s.contactTech}</span>
          </div>
          <RegionNotice />
        </div>
      </div>
    </DetailCanvas>
  );
}

export const SITE_THUMB_ALT = MOCK_TEXT.ko.site.thumbAlt;

export function SiteThumb({ theme }: { theme?: MockTheme }) {
  const s = useMockText().site;
  return (
    <ThumbCanvas theme={theme} label={s.thumbAlt}>
      <MockNav
        items={s.navThumb}
        current={s.current}
        action={
          <span className="st-lang-anchor">
            <LangButton />
            <LangMenu />
          </span>
        }
      />
      <div className="st-thumb">
        <RegionNotice big />
      </div>
    </ThumbCanvas>
  );
}

/**
 * 프로젝트 1. 흩어진 해외 사이트 통합.
 * 강조할 한 지점: 큰 창의 국가별 안내 영역 (라벤더 면은 이 영역 하나뿐).
 * 국가별 내용은 접속 위치에 따라 자동으로 바뀝니다. 국가 선택 버튼, 지도, 지구본, 국기는 쓰지 않습니다.
 */
import { ArrowRight, Check, ChevronDown, FileText, Languages, MapPin } from "lucide-react";
import { Button, DetailCanvas, Icon, MockNav, type MockTheme, ThumbCanvas } from "./Mock";
import "./site-mock.css";

const NAV = ["제품", "활용 사례", "자료", "지원"];
const NAV_THUMB = ["제품", "자료", "지원"];
const LANGS = ["한국어", "English", "日本語", "Español"];
const PRODUCTS = [
  { name: "제품 A", text: "문서를 쓰는 기본 도구" },
  { name: "제품 B", text: "함께 고치는 공동 편집" },
  { name: "제품 C", text: "자주 쓰는 서식 모음" },
];

/** 통합 전: 배치가 제각각인 작은 회색 창 8개. 글자 대신 회색 막대를 쓰는 유일한 곳입니다. */
const BEFORE_LAYOUTS = [
  "hero",
  "split",
  "list",
  "grid",
  "side",
  "banner",
  "cols",
  "stack",
] as const;

function MiniWindow({ layout }: { layout: (typeof BEFORE_LAYOUTS)[number] }) {
  return (
    <div className={`st-mini st-mini--${layout}`} aria-hidden="true">
      <div className="st-mini-bar" />
      <div className="st-mini-body">
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

function Before() {
  return (
    <div className="st-before">
      <p className="mk-meta st-before-title">통합 전</p>
      <div className="st-before-grid">
        {BEFORE_LAYOUTS.map((l) => (
          <MiniWindow key={l} layout={l} />
        ))}
      </div>
      <span className="st-arrow">
        <Icon as={ArrowRight} size={20} />
      </span>
    </div>
  );
}

function LangMenu() {
  return (
    <ul className="st-lang-menu mk-card">
      {LANGS.map((l, i) => (
        <li key={l} aria-selected={i === 0}>
          <span>{l}</span>
          {i === 0 && <Icon as={Check} />}
        </li>
      ))}
    </ul>
  );
}

function LangButton() {
  return (
    <span className="mk-btn mk-btn--secondary st-lang-btn" aria-expanded="true">
      <Icon as={Languages} />
      한국어
      <Icon as={ChevronDown} />
    </span>
  );
}

function RegionNotice({ big = false }: { big?: boolean }) {
  return (
    <div className={`st-notice mk-accent${big ? " st-notice--big" : ""}`}>
      <span className="st-notice-head">
        <Icon as={MapPin} />
        <span className="mk-section">접속 국가 A에 맞춘 안내</span>
      </span>
      <p className="mk-body">이 나라의 판매처와 교육 일정을 보여 드려요.</p>
      {big && <span className="mk-body st-notice-link">가까운 판매처 보기</span>}
    </div>
  );
}

export const SITE_ALT =
  "배치가 제각각인 작은 사이트 8개가 메뉴, 4개 언어, 제품 카드, 문의 경로를 갖춘 하나의 사이트로 모이고, 같은 자리의 국가별 안내만 접속 국가에 따라 달라지는 예시 화면.";

export function SiteDetail({ theme }: { theme?: MockTheme }) {
  return (
    <DetailCanvas
      theme={theme}
      label={SITE_ALT}
      aside={<Before />}
      windowTitle="통합 후"
      overlay={
        <div className="st-overlay mk-card" data-mk-overlay>
          <span className="mk-section">접속 국가 B에서는</span>
          <p className="mk-body">같은 자리에 국가 B의 판매처와 문의 창구가 나와요.</p>
        </div>
      }
    >
      <MockNav
        items={NAV}
        current="제품"
        action={
          <>
            <span className="st-lang-anchor">
              <LangButton />
              <LangMenu />
            </span>
            <span data-mk-hide-narrow>
              <Button kind="primary">시작하기</Button>
            </span>
          </>
        }
      />
      <div className="st-body">
        <div className="st-hero">
          <h3 className="mk-title">하나의 사이트에서 모든 제품을</h3>
          <p className="mk-body st-sub">제품 소개와 자료, 지원을 한곳에서 찾아요.</p>
        </div>
        <ul className="st-products" data-mk-stack>
          {PRODUCTS.map((p) => (
            <li key={p.name} className="mk-card st-product">
              <Icon as={FileText} size={20} />
              <span className="mk-section">{p.name}</span>
              <span className="mk-body st-sub">{p.text}</span>
            </li>
          ))}
        </ul>
        <div className="st-bottom" data-mk-stack>
          <div className="st-links">
            <span className="mk-section">문의</span>
            <span className="mk-link mk-body">구매 문의</span>
            <span className="mk-link mk-body">기술 문의</span>
          </div>
          <RegionNotice />
        </div>
      </div>
    </DetailCanvas>
  );
}

export const SITE_THUMB_ALT = "열린 언어 메뉴와 접속 국가 A에 맞춘 안내 영역을 크게 보여 주는 예시 화면.";

export function SiteThumb({ theme }: { theme?: MockTheme }) {
  return (
    <ThumbCanvas theme={theme} label={SITE_THUMB_ALT}>
      <MockNav
        items={NAV_THUMB}
        current="제품"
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

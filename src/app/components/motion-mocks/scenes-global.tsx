/** 글로벌 사이트 분야의 움직이는 예시 화면 */
import { ArrowDown, Check, ChevronDown, FileText, Info, Languages, Layers, MapPin, Search } from "../mockups/icons";
import { ease, pressed, seg, typed } from "./Stage";
import { Btn, Fx, on, Pill, scene, Seg, Win } from "./kit";

/* exp-1-1: 제품과 국가마다 모양이 제각각인 사이트 여섯 개가 하나로 겹쳐지며, 같은 모양의 한 사이트가 됩니다.
   다 합친 사이트에는 제품 메뉴와 국가 고르기가 함께 있습니다. */
const PIECES = [
  { name: "제품 A", x: 19, y: 30, r: -7, v: 0 },
  { name: "제품 B", x: 50, y: 24, r: 3, v: 1 },
  { name: "제품 C", x: 81, y: 31, r: -3, v: 2 },
  { name: "국가 A", x: 20, y: 74, r: 4, v: 3 },
  { name: "국가 B", x: 51, y: 77, r: -4, v: 4 },
  { name: "국가 C", x: 80, y: 72, r: 6, v: 5 },
];
const U = { appear: 120, gather: 1600, each: 90, travel: 900, site: 2350, nav: 2900, navEach: 160, country: 3600 };
const U_DONE = U.country + 500;

/** 사이트마다 다른 뼈대: 상단 띠 두께, 메뉴 위치, 본문 배치가 모두 다릅니다. */
function Skeleton({ v }: { v: number }) {
  switch (v) {
    case 0:
      return (
        <span className="mm-sk mm-sk-cols">
          <i className="mm-sk-band mm-sk-thick" />
          <span className="mm-sk-row">
            <i />
            <i />
          </span>
        </span>
      );
    case 1:
      return (
        <span className="mm-sk mm-sk-side">
          <i className="mm-sk-rail" />
          <span className="mm-sk-lines">
            <i />
            <i />
            <i />
          </span>
        </span>
      );
    case 2:
      return (
        <span className="mm-sk mm-sk-hero">
          <i className="mm-sk-dot" />
          <i className="mm-sk-line" />
        </span>
      );
    case 3:
      return (
        <span className="mm-sk">
          <i className="mm-sk-band" />
          <span className="mm-sk-tiles">
            <i />
            <i />
            <i />
            <i />
          </span>
        </span>
      );
    case 4:
      return (
        <span className="mm-sk">
          <i className="mm-sk-img" />
          <i className="mm-sk-line" />
        </span>
      );
    default:
      return (
        <span className="mm-sk">
          <span className="mm-sk-tabs">
            <i />
            <i />
            <i />
          </span>
          <i className="mm-sk-line" />
          <i className="mm-sk-line mm-sk-short" />
        </span>
      );
  }
}

export const EXP_1_1 = scene(
  U_DONE,
  "제품 A, 제품 B, 제품 C, 국가 A, 국가 B, 국가 C의 사이트 여섯 개가 서로 다른 모양으로 흩어져 있다가 가운데로 겹쳐지며, 같은 모양의 사이트 하나가 되는 예시 화면. 합쳐진 사이트 위쪽에는 제품 메뉴가, 아래쪽에는 국가 고르기가 있습니다.",
  ({ t }) => {
    const s = ease(seg(t, U.site, U.site + 600));
    return (
      <div className="mm-merge">
        {PIECES.map((p, i) => {
          const a = ease(seg(t, U.appear * i, U.appear * i + 400));
          const m = ease(seg(t, U.gather + i * U.each, U.gather + i * U.each + U.travel));
          const fade = Math.min(1, Math.max(0, (m - 0.55) / 0.45));
          return (
            <div
              key={p.name}
              className={`mm-uni-piece v${p.v}`}
              style={{
                left: `calc(${p.x}% + ${(50 - p.x) * m}%)`,
                top: `calc(${p.y}% + ${(50 - p.y) * m}%)`,
                opacity: a * (1 - fade),
                transform: `translate(-50%, -50%) rotate(${p.r * (1 - m)}deg) scale(${(0.9 + 0.1 * a) * (1 - 0.25 * m)})`,
              }}
            >
              <span className="mm-uni-name">{p.name}</span>
              <Skeleton v={p.v} />
            </div>
          );
        })}
        <div
          className="mm-uni-site mk-card"
          style={{ opacity: s, transform: `translate(-50%, -50%) scale(${0.85 + 0.15 * s})` }}
        >
          <div className="mm-uni-top">
            <i className="mm-uni-logo" aria-hidden />
            <span className="mm-uni-nav">
              {["제품 A", "제품 B", "제품 C"].map((n, k) => (
                <span key={n} className="mk-meta" style={{ opacity: ease(seg(t, U.nav + k * U.navEach, U.nav + k * U.navEach + 300)) }}>
                  {n}
                </span>
              ))}
            </span>
          </div>
          <div className="mm-uni-hero">
            <i className="mm-sk-line" />
            <i className="mm-sk-line mm-sk-short" />
          </div>
          <div className="mm-uni-cards">
            <i />
            <i />
            <i />
          </div>
          <div className="mm-uni-foot">
            <span className="mk-meta">국가</span>
            {["국가 A", "국가 B", "국가 C"].map((n, k) => (
              <span
                key={n}
                className={`mm-uni-chip${k === 0 ? " mk-accent" : ""}`}
                style={{ opacity: ease(seg(t, U.country + k * 120, U.country + k * 120 + 300)) }}
              >
                {n}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  },
);

/* exp-1-2: 같은 영어 사이트를 국가 A와 국가 B에서 열면, 보이는 제품과 안내가 나라에 맞게 달라집니다.
   두 화면을 나란히 두고, 나라마다 다른 부분만 진하게 표시합니다. */
const CB = { fill: 900, diff: 2000 };
const CB_SIDES = [
  { country: "국가 A", products: ["Product A", "Product B"], notice: "Contact for Country A" },
  { country: "국가 B", products: ["Product A", "Product C"], notice: "Contact for Country B" },
];
export const EXP_1_2 = scene(
  CB.diff + 800,
  "언어는 English로 같은 사이트를 국가 A와 국가 B에서 연 두 화면이 나란히 있습니다. 두 화면 모두 Product A는 같고, 국가 A에는 Product B와 국가 A 문의 창구가, 국가 B에는 Product C와 국가 B 문의 창구가 보이며, 나라마다 다른 부분이 진하게 표시되는 예시 화면.",
  ({ t }) => {
    const fill = ease(seg(t, CB.fill, CB.fill + 500));
    const diff = on(t, CB.diff);
    return (
      <div className="mm-pad mm-geo">
        <div className="mm-geo-head">
          <span className="mm-geo-same">
            <Languages size={14} aria-hidden />
            두 화면 모두 English
          </span>
        </div>
        <div className="mm-geo-sides">
          {CB_SIDES.map((side, n) => (
            <div key={side.country} className="mm-geo-side">
              <span className="mm-geo-where">
                <MapPin size={14} aria-hidden />
                {side.country}에서 접속
              </span>
              <div className="mm-geo-win mk-card">
                <span className="mm-geo-title">Products</span>
                {side.products.map((pr, k) => (
                  <span
                    key={pr}
                    className={`mm-geo-item${k > 0 && diff ? " is-diff" : ""}`}
                    style={{ opacity: fill, transform: `translateY(${6 * (1 - fill)}px)` }}
                  >
                    <Layers size={14} aria-hidden />
                    {pr}
                  </span>
                ))}
                <span
                  className={`mm-geo-item mm-geo-note${diff ? " is-diff" : ""}`}
                  style={{ opacity: fill, transform: `translateY(${6 * (1 - fill)}px)` }}
                >
                  <Info size={14} aria-hidden />
                  {side.notice}
                </span>
              </div>
              <span className="mm-geo-cap" style={{ opacity: diff ? 1 : 0 }}>
                {n === 0 ? "국가 A에만 Product B" : "국가 B에만 Product C"}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  },
);

/* exp-1-3: 언어를 차례로 고르면 같은 화면의 문구가 그 언어로 바뀝니다. 고른 칸 표시는 미끄러지듯 옮겨 갑니다. */
const LANGS = ["한국어", "English", "日本語", "Español"];
const COPY = [
  { title: "제품 소개", body: "필요한 제품을 찾아보세요.", cta: "문의하기" },
  { title: "Products", body: "Find the product you need.", cta: "Contact us" },
  { title: "製品紹介", body: "必要な製品を探してみましょう。", cta: "お問い合わせ" },
  { title: "Productos", body: "Encuentre el producto que necesita.", cta: "Contacto" },
];
const LT = [0, 1200, 2400, 3600];
export const EXP_1_3 = scene(
  LT[3] + 500,
  "언어 메뉴에서 한국어, English, 日本語, Español을 차례로 고르면 같은 화면의 제목, 설명, 버튼 문구가 그 언어로 바뀌는 예시 화면.",
  ({ t }) => {
    const i = LT.filter((x) => t >= x).length - 1;
    const moving = i > 0 ? ease(seg(t, LT[i], LT[i] + 320)) : 1;
    const pos = i > 0 ? i - 1 + moving : 0;
    const c = COPY[i];
    return (
      <div className="mm-center">
        <div className="mm-hig mm-hig-lang mk-card">
          <div className="mm-hseg" role="presentation">
            <span className="mm-hseg-thumb" style={{ transform: `translateX(${pos * 100}%)` }} />
            {LANGS.map((l, n) => (
              <span key={l} className={`mm-hseg-item${n === i ? " is-on" : ""}`}>
                {l}
              </span>
            ))}
          </div>
          <div className="mm-hig-hero">
            <span className="mm-hig-art" aria-hidden>
              <Layers size={26} />
            </span>
            <span className="mm-hig-copy mm-rise" key={i}>
              <span className="mm-hig-big">{c.title}</span>
              <span className="mm-hig-sub">{c.body}</span>
            </span>
          </div>
          <span className="mm-hig-cta mm-rise" key={`b-${i}`}>
            {c.cta}
          </span>
        </div>
      </div>
    );
  },
);

/* exp-1-4: 글을 끝까지 내리면 바로 아래에 구독, 다운로드, 가입 버튼이 나오고 다운로드를 누릅니다. */
const SC = { start: 700, end: 2300, cta: 2300, press: 3300 };
const ARTICLE = [
  { h: "설계를 시작하기 전에", p: "구조물의 쓰임과 놓일 자리를 먼저 정리하면 이후 단계에서 고칠 일이 줄어듭니다." },
  { h: "하중 조건 정하기", p: "자중, 차량, 바람처럼 구조물에 걸리는 힘을 하나씩 나누어 조합을 만듭니다." },
  { h: "해석 결과 읽기", p: "변위와 응력을 함께 보면서 기준을 넘는 부분이 있는지 확인합니다." },
  { h: "검토할 때 놓치기 쉬운 것", p: "단위와 경계 조건을 마지막에 한 번 더 확인하는 것이 좋습니다." },
];
export const EXP_1_4 = scene(
  SC.press + 500,
  "콘텐츠 글을 끝까지 내리면 바로 아래에 구독, 다운로드, 가입 버튼이 나오고, 다운로드를 누르는 예시 화면.",
  ({ t }) => {
    const s = ease(seg(t, SC.start, SC.end));
    const down = pressed(t, SC.press);
    const got = on(t, SC.press + 180);
    return (
      <div className="mm-center">
        <div className="mm-hig mm-hig-read mk-card">
          <div className="mm-scroll" style={{ transform: `translateY(${-178 * s}px)` }}>
            <span className="mm-hig-kicker">가이드</span>
            <span className="mm-hig-big">구조 해석 입문 가이드</span>
            {ARTICLE.map((a) => (
              <span key={a.h} className="mm-para">
                <span className="mm-hig-name">{a.h}</span>
                <span className="mm-hig-sub">{a.p}</span>
              </span>
            ))}
            <Fx show={on(t, SC.cta)} className="mm-hig-cta-card">
              <span className="mm-hig-name">이 가이드를 PDF로 받아 보세요</span>
              <span className="mm-hig-actions">
                <span className="mm-hig-btn">구독</span>
                <span className={`mm-hig-btn is-primary mm-press${down ? " is-down" : ""}`}>
                  {got ? <Check size={16} aria-hidden /> : <ArrowDown size={16} aria-hidden />}
                  다운로드
                </span>
                <span className="mm-hig-btn">가입</span>
              </span>
            </Fx>
          </div>
        </div>
      </div>
    );
  },
);

/* exp-1-7: 엑셀 파일과 외부 링크에 흩어진 자료가 자료실 한 목록으로 모입니다.
   목록에서 자료를 누르면 그 자리에서 이메일 칸이 펼쳐지고, 제출하면 같은 줄에서 바로 받을 수 있게 됩니다. */
const R = { gather: 500, each: 180, travel: 800, pick: 2300, open: 2500, type: 2800, submit: 4500, done: 4700 };
const SOURCES = [
  { label: "엑셀 파일", x: 8, y: 14 },
  { label: "외부 링크", x: 92, y: 30 },
  { label: "외부 링크", x: 10, y: 88 },
];
const DOCS = [
  { n: "제품 소개서", m: "PDF · 12쪽" },
  { n: "설치 가이드", m: "PDF · 8쪽" },
  { n: "기술 자료집", m: "PDF · 24쪽" },
];
export const EXP_1_7 = scene(
  R.done + 300,
  "엑셀 파일과 외부 링크에 흩어져 있던 자료가 자료실의 한 목록으로 모이고, 목록에서 제품 소개서를 누르면 그 줄 아래에 이메일 칸이 펼쳐지며, sample@example.com을 넣고 받기를 누르면 같은 줄에서 바로 내려받을 수 있게 되는 예시 화면.",
  ({ t }) => {
    const email = typed("sample@example.com", t, R.type, 85);
    const open = ease(seg(t, R.open, R.open + 350));
    const done = on(t, R.done);
    return (
      <div className="mm-merge">
        <div className="mm-hig mm-hig-lib mk-card">
          <div className="mm-hig-head">
            <span className="mm-hig-title">자료실</span>
            <span className="mm-hig-search">
              <Search size={14} aria-hidden />
              자료 찾기
            </span>
          </div>
          <div className="mm-hig-rows">
            {DOCS.map((d, i) => {
              const land = seg(t, R.gather + i * R.each + R.travel * 0.6, R.gather + i * R.each + R.travel);
              const first = i === 0;
              return (
                <div
                  key={d.n}
                  className={`mm-hig-row${first && open > 0 ? " is-open" : ""}`}
                  style={{ opacity: land, transform: `translateY(${8 * (1 - land)}px)` }}
                >
                  <span className={`mm-hig-row-main mm-press${first && pressed(t, R.pick) ? " is-down" : ""}`}>
                    <span className="mm-hig-icon mm-hig-icon-sm">
                      <FileText size={16} aria-hidden />
                    </span>
                    <span className="mm-hig-text">
                      <span className="mm-hig-name">{d.n}</span>
                      <span className="mm-hig-sub">{d.m}</span>
                    </span>
                    {first && done ? (
                      <span className="mm-hig-btn is-primary mm-hig-btn-sm mm-pop">
                        <ArrowDown size={14} aria-hidden />
                        받기
                      </span>
                    ) : (
                      <ChevronDown size={16} aria-hidden className="mm-hig-chev" />
                    )}
                  </span>
                  {first && (
                    <span className="mm-hig-gate" style={{ height: `${(done ? 0 : 42) * open}px`, opacity: done ? 0 : open }}>
                      <span className="mm-hig-input mk-num">{email || <span className="mm-hig-ph">이메일 주소</span>}</span>
                      <span className={`mm-hig-btn is-primary mm-hig-btn-sm mm-press${pressed(t, R.submit) ? " is-down" : ""}`}>제출</span>
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        {SOURCES.map((s, i) => {
          const m = ease(seg(t, R.gather + i * R.each, R.gather + i * R.each + R.travel));
          return (
            <span
              key={`${s.label}-${i}`}
              className="mm-hig-chip"
              style={{
                left: `calc(${s.x}% + ${(50 - s.x) * m}%)`,
                top: `calc(${s.y}% + ${(42 + i * 14 - s.y) * m}%)`,
                opacity: m < 0.6 ? 1 : 1 - (m - 0.6) / 0.4,
              }}
            >
              <FileText size={12} aria-hidden />
              {s.label}
            </span>
          );
        })}
      </div>
    );
  },
);

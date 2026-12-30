/** 글로벌 사이트 분야의 움직이는 예시 화면 */
import { ArrowDown, Check, FileText, Languages, Layers, MapPin } from "../mockups/icons";
import { ease, pressed, seg, typed } from "./Stage";
import { Btn, Fx, on, Pill, scene, Seg, Win } from "./kit";

/* exp-1-1: 작은 사이트 여섯 개가 하나의 사이트의 메뉴와 국가 칸으로 자리 잡습니다. */
const PIECES = [
  { name: "제품 A", sx: 17, sy: 24, k: -1, row: 0 },
  { name: "제품 B", sx: 50, sy: 24, k: 0, row: 0 },
  { name: "제품 C", sx: 83, sy: 24, k: 1, row: 0 },
  { name: "국가 A", sx: 17, sy: 70, k: -1, row: 1 },
  { name: "국가 B", sx: 50, sy: 70, k: 0, row: 1 },
  { name: "국가 C", sx: 83, sy: 70, k: 1, row: 1 },
];
const M = { start: 900, each: 110, travel: 1100, frame: 1300 };
const M_DONE = M.start + 5 * M.each + M.travel + 200;

export const EXP_1_1 = scene(
  M_DONE,
  "제품 A, 제품 B, 제품 C, 국가 A, 국가 B, 국가 C라고 적힌 작은 사이트 여섯 개가 가운데로 모이면서, 하나의 사이트 안의 제품 메뉴와 국가 칸으로 자리 잡는 예시 화면.",
  ({ t }) => {
    const f = ease(seg(t, M.frame, M.frame + 700));
    return (
      <div className="mm-merge">
        <div
          className="mm-site2 mk-card"
          style={{ opacity: f, transform: `translate(-50%, -50%) scale(${0.92 + 0.08 * f})` }}
        >
          <div className="mm-site2-bar mk-accent">
            <span className="mk-meta mk-num">example.com</span>
          </div>
          <div className="mm-site2-row">
            <span className="mk-meta">제품</span>
          </div>
          <div className="mm-site2-hero">
            <span className="mk-section">하나의 사이트</span>
          </div>
          <div className="mm-site2-row">
            <span className="mk-meta">국가</span>
          </div>
        </div>
        {PIECES.map((p, i) => {
          const m = ease(seg(t, M.start + i * M.each, M.start + i * M.each + M.travel));
          const tx = `(50% + ${p.k} * min(120px, 25%))`;
          const ty = p.row === 0 ? "34%" : "75%";
          return (
            <div
              key={p.name}
              className="mm-piece"
              style={{
                left: `calc(${p.sx}% * ${1 - m} + ${tx} * ${m})`,
                top: `calc(${p.sy}% * ${1 - m} + ${ty} * ${m})`,
                width: `calc(26% * ${1 - m} + 84px * ${m})`,
                height: `calc(84px * ${1 - m} + 32px * ${m})`,
                borderRadius: `${10 + 6 * m}px`,
              }}
            >
              <span className="mm-piece-bar" style={{ opacity: 1 - m, height: `${10 * (1 - m)}px` }} />
              <span className="mm-piece-name">{p.name}</span>
              <span className="mm-piece-lines" style={{ opacity: 1 - m }}>
                <i />
                <i />
              </span>
            </div>
          );
        })}
      </div>
    );
  },
);

/* exp-1-2: 같은 영어 사이트에서 접속 국가만 A에서 B로 바뀝니다. */
const CB = 2200;
export const EXP_1_2 = scene(
  CB + 500,
  "언어는 English 그대로인 같은 사이트에서 접속 국가가 국가 A에서 국가 B로 바뀌자, 보이는 제품과 안내가 국가 B에 맞게 바뀌는 예시 화면.",
  ({ t }) => {
    const b = on(t, CB);
    const prods = b ? ["Product A", "Product C"] : ["Product A", "Product B"];
    return (
      <div className="mm-pad mm-center-col">
        <div className="mm-row-gap mm-mb">
          <Pill>
            <MapPin size={12} aria-hidden />
            접속 국가: {b ? "국가 B" : "국가 A"}
          </Pill>
          <Pill>
            <Languages size={12} aria-hidden />
            언어: English
          </Pill>
        </div>
        <Win className="mm-w-wide">
          <span className="mk-section">Products</span>
          <div className="mm-cards2" key={b ? "b" : "a"}>
            {prods.map((p) => (
              <span key={p} className="mm-box mm-mini-card mm-pop">
                <Layers size={16} aria-hidden />
                <span className="mk-body">{p}</span>
              </span>
            ))}
          </div>
          <div className="mm-box mk-accent mm-pop" key={b ? "nb" : "na"}>
            <span className="mk-body">{b ? "Notice for visitors in Country B" : "Notice for visitors in Country A"}</span>
          </div>
        </Win>
      </div>
    );
  },
);

/* exp-1-3: 언어를 차례로 고르면 같은 화면의 문구가 그 언어로 바뀝니다. */
const LANGS = ["한국어", "English", "日本語", "Español"];
const COPY = [
  { title: "제품 소개", body: "필요한 제품을 찾아보세요.", cta: "문의하기" },
  { title: "Products", body: "Find the product you need.", cta: "Contact us" },
  { title: "製品紹介", body: "必要な製品を探してみましょう。", cta: "お問い合わせ" },
  { title: "Productos", body: "Encuentre el producto que necesita.", cta: "Contacto" },
];
const LT = [0, 1100, 2200, 3300];
export const EXP_1_3 = scene(
  LT[3] + 400,
  "언어 메뉴에서 한국어, English, 日本語, Español을 차례로 고르면 같은 화면의 제목, 설명, 버튼 문구가 그 언어로 바뀌는 예시 화면.",
  ({ t }) => {
    const i = LT.filter((x) => t >= x).length - 1;
    const down = LT.findIndex((x) => x > 0 && pressed(t, x));
    const c = COPY[i];
    return (
      <div className="mm-pad mm-center-col">
        <div className="mm-mb">
          <Seg options={LANGS} sel={i} down={down} accent />
        </div>
        <Win className="mm-w-wide">
          <div className="mm-pop mm-col" key={i}>
            <span className="mk-title">{c.title}</span>
            <span className="mk-body mm-sub">{c.body}</span>
            <span>
              <Btn kind="primary">{c.cta}</Btn>
            </span>
          </div>
        </Win>
      </div>
    );
  },
);

/* exp-1-4: 글을 끝까지 내리면 바로 아래에 구독, 다운로드, 가입 버튼이 나오고 다운로드를 누릅니다. */
const SC = { start: 700, end: 2300, cta: 2300, press: 3300 };
export const EXP_1_4 = scene(
  SC.press + 400,
  "콘텐츠 글을 끝까지 내리면 바로 아래에 구독, 다운로드, 가입 버튼이 나오고, 다운로드를 누르는 예시 화면.",
  ({ t }) => {
    const s = ease(seg(t, SC.start, SC.end));
    const down = pressed(t, SC.press);
    const got = on(t, SC.press + 180);
    return (
      <div className="mm-pad mm-center-col">
        <Win className="mm-w-wide mm-scroll-win">
          <div className="mm-scroll" style={{ transform: `translateY(${-150 * s}px)` }}>
            <span className="mk-meta">콘텐츠</span>
            <span className="mk-section">교량 설계 가이드 A</span>
            {["설계를 시작하기 전에 확인할 것", "하중 조건을 정하는 순서", "해석 결과를 읽는 방법", "검토할 때 자주 놓치는 부분"].map(
              (h) => (
                <span key={h} className="mm-para">
                  <span className="mk-body mm-strong">{h}</span>
                  <span className="mk-body mm-sub">예시 글입니다. 이 부분에 글의 내용이 이어집니다.</span>
                </span>
              ),
            )}
            <Fx show={on(t, SC.cta)} className="mm-row-gap mm-cta-row">
              <Btn>구독</Btn>
              <Btn accent down={down}>
                {got ? <Check size={16} aria-hidden /> : <ArrowDown size={16} aria-hidden />}
                다운로드
              </Btn>
              <Btn>가입</Btn>
            </Fx>
          </div>
        </Win>
      </div>
    );
  },
);

/* exp-1-7: 흩어진 자료가 한 목록으로 모이고, 자료를 누르고 이메일을 넣으면 자료가 열립니다. */
const R = { gather: 700, gatherEnd: 1700, pick: 2200, form: 2400, type: 2600, submit: 4300, open: 4500 };
const SOURCES = [
  { label: "엑셀 파일", sx: 12, sy: 22 },
  { label: "외부 링크 A", sx: 86, sy: 26 },
  { label: "외부 링크 B", sx: 20, sy: 80 },
];
export const EXP_1_7 = scene(
  R.open + 300,
  "엑셀 파일과 외부 링크에 흩어져 있던 자료가 한 목록으로 모이고, 자료 A를 누른 뒤 폼에 sample@example.com을 넣으면 자료가 열리는 예시 화면.",
  ({ t }) => {
    const g = ease(seg(t, R.gather, R.gatherEnd));
    const email = typed("sample@example.com", t, R.type, 85);
    const opened = on(t, R.open);
    return (
      <div className="mm-merge">
        {SOURCES.map((s) => (
          <span
            key={s.label}
            className="mm-source mm-pill"
            style={{
              left: `calc(${s.sx}% * ${1 - g} + 50% * ${g})`,
              top: `calc(${s.sy}% * ${1 - g} + 45% * ${g})`,
              opacity: 1 - g,
            }}
          >
            <FileText size={12} aria-hidden />
            {s.label}
          </span>
        ))}
        <Fx show={g > 0.6} className="mm-res-list mk-card">
          <span className="mk-section">자료 목록</span>
          {["자료 A", "자료 B", "자료 C"].map((n, i) => (
            <span key={n} className={`mm-res-row mm-press${i === 0 && pressed(t, R.pick) ? " is-down" : ""}`}>
              <FileText size={16} aria-hidden />
              <span className="mk-body">{n}</span>
            </span>
          ))}
        </Fx>
        <Fx show={on(t, R.form) && !opened} className="mm-res-form mk-card">
          <span className="mk-section">자료 A 보기</span>
          <span className="mm-field-label">이메일</span>
          <span className="mm-field mk-num">{email || <span className="mm-sub">이메일을 입력해 주세요</span>}</span>
          <Btn kind="primary" down={pressed(t, R.submit)}>
            자료 열기
          </Btn>
        </Fx>
        <Fx show={opened} className="mm-res-form mk-card mk-accent">
          <FileText size={20} aria-hidden />
          <span className="mk-section">자료 A</span>
          <span className="mk-body">자료가 열렸어요.</span>
        </Fx>
      </div>
    );
  },
);

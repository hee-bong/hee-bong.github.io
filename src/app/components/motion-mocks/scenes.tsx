/**
 * 상세 창의 움직이는 예시 화면. slug마다 동작 하나만 보여 줍니다.
 * 회사, 실제 서비스, 성과 수치는 넣지 않고 제품 A, 수상자 A, sample@example.com 같은 예시만 씁니다.
 * 강조색(연한 면, --mk-lav)은 장면마다 한 곳에만 씁니다.
 */
import { Award, Check, Clap, Donate, FileText, Play, Upload, UserId } from "../mockups/icons";
import { ease, pressed, type SceneDef, seg, typed } from "./Stage";
import * as A from "./scenes-account";
import * as G from "./scenes-global";
import * as GR from "./scenes-growth";
import * as L2 from "./scenes-learn";
import * as MK from "./scenes-marketing";
import * as O from "./scenes-other";
import * as P from "./scenes-personal";

/* ---------- exp-2-4: 이메일 입력 칸에서 @가 글자를 따라옵니다 ---------- */
const EMAIL_USER = "sample";
const EMAIL_HOST = "example.com";
const E = { user: 900, per: 170, at: 2200, host: 2450, hostPer: 120 };
const E_DONE = E.host + EMAIL_HOST.length * E.hostPer + 250;

function EmailScene({ t }: { t: number }) {
  const user = typed(EMAIL_USER, t, E.user, E.per);
  const hasAt = t >= E.at;
  const host = hasAt ? typed(EMAIL_HOST, t, E.host, E.hostPer) : "";
  const done = t >= E_DONE;
  const empty = user === "";
  return (
    <div className="mm-center">
      <div className="mk-card mm-login">
        <span className="mk-section">로그인</span>
        <label className="mm-label mk-body">이메일</label>
        <div className={`mm-input${done ? " mk-accent" : ""}`}>
          {empty ? (
            <span className="mm-ph">이메일을 입력해 주세요</span>
          ) : (
            <span className="mm-typed mk-num">
              {user}
              {hasAt ? (
                <>
                  <span className="mm-at">@</span>
                  {host}
                  {!done && <span className="mm-caret" />}
                </>
              ) : (
                <>
                  <span className="mm-caret" />
                  {/* 아직 입력하지 않은 @: 연한 회색으로 글자 바로 뒤를 따라옵니다 */}
                  <span className="mm-at mm-at--ghost">@</span>
                </>
              )}
            </span>
          )}
          {done && (
            <span className="mm-ok">
              <Check size={16} aria-hidden />
            </span>
          )}
        </div>
        <span className="mk-btn mk-btn--primary mm-full">로그인</span>
      </div>
    </div>
  );
}

export const EMAIL_SCENE: SceneDef = {
  loop: E_DONE + 2300,
  done: E_DONE + 100,
  alt: "로그인 칸에 sample을 한 글자씩 입력하는 동안 연한 회색 @가 글자 바로 뒤를 따라오고, @를 직접 입력하면 진한 글자로 바뀌며, example.com까지 입력하면 확인 표시가 나오는 예시 화면.",
  render: (p) => <EmailScene {...p} />,
};

/* ---------- exp-4-5: 박수를 보내면 정확히 2초 뒤 기부 참여 창이 열립니다 ---------- */
const C = { press: 1000, wait: 2000 };
const C_OPEN = C.press + C.wait;

function ClapScene({ t }: { t: number }) {
  const clapped = t >= C.press;
  const wait = seg(t, C.press, C_OPEN);
  const open = t >= C_OPEN;
  const pop = ease(seg(t, C_OPEN, C_OPEN + 300));
  return (
    <div className="mm-center">
      {/* 기부 창이 뜨면 뒤 카드는 살짝 작아지며 뒤로 물러나고, 화면 전체를 어둡게 덮어 앞 창만 또렷하게 보이게 합니다. */}
      <div className="mk-card mm-winner" style={{ transform: `scale(${1 - 0.06 * pop})` }}>
        <span className="mm-avatar" />
        <span className="mk-section">수상자 A</span>
        <span className="mk-meta">올해의 수상자</span>
        <span
          className={`mk-btn mk-btn--secondary mm-press${pressed(t, C.press) ? " is-down" : ""}`}
          aria-pressed={clapped}
        >
          <Clap size={16} aria-hidden />
          {clapped ? "박수를 보냈어요" : "박수 보내기"}
        </span>
        <span className="mm-timer" data-on={clapped && !open ? "true" : undefined}>
          <span className="mm-timer-bar" style={{ transform: `scaleX(${wait})` }} />
        </span>
        <span className="mk-meta mk-num mm-timer-text">{clapped && !open ? "2초 뒤 기부 참여 창" : "\u00a0"}</span>
      </div>
      {open && <div className="mm-scrim" style={{ opacity: pop }} aria-hidden />}
      {open && (
        <div className="mm-sheet mk-card" style={{ opacity: pop, transform: `translateY(calc(-50% + ${(1 - pop) * 16}px)) scale(${0.96 + 0.04 * pop})` }}>
          <span className="mm-sheet-icon">
            <Donate size={20} aria-hidden />
          </span>
          <span className="mk-section">기부 참여</span>
          <span className="mk-body mm-sub">수상자 A를 응원하며 기부에 참여할 수 있어요.</span>
          <span className="mk-btn mm-accent-btn mk-accent">참여하기</span>
        </div>
      )}
    </div>
  );
}

export const CLAP_SCENE: SceneDef = {
  loop: C_OPEN + 300 + 2300,
  done: C_OPEN + 400,
  alt: "수상자 A에게 박수 보내기를 누르면 2초 동안 막대가 차오르고, 정확히 2초 뒤 기부 참여 창이 열리는 예시 화면.",
  render: (p) => <ClapScene {...p} />,
};

/* ---------- exp-3-2: 분야와 난이도 필터를 차례로 고르면 목록이 좁혀지고, 카드의 같은 태그가 함께 표시됩니다 ----------
   보여 줄 것: 필터와 카드 태그가 같은 기준이라 카드만 보고도 맞는 영상인지 알 수 있고, 외부 연사 영상은 썸네일로 구분됩니다. */
const VIDEOS = [
  { title: "교량 모델링 시작하기", field: "교량", level: "입문", guest: false, fresh: true },
  { title: "교량 해석 결과 읽기", field: "교량", level: "중급", guest: false, fresh: false },
  { title: "건물 하중 기초", field: "건축", level: "입문", guest: false, fresh: false },
  { title: "교량에 작용하는 하중", field: "교량", level: "입문", guest: true, fresh: false },
];
const W = { bridge: 1100, beginner: 2700 };
const W_DONE = W.beginner + 500;

function FilterScene({ t }: { t: number }) {
  const bridge = t >= W.bridge;
  const beginner = t >= W.beginner;
  const shown = VIDEOS.filter((v) => (!bridge || v.field === "교량") && (!beginner || v.level === "입문"));
  const filters = [
    { k: "분야", v: bridge ? "교량" : "전체", on: bridge, at: W.bridge },
    { k: "제품", v: "전체", on: false, at: -1 },
    { k: "지역", v: "전체", on: false, at: -1 },
    { k: "난이도", v: beginner ? "입문" : "전체", on: beginner, at: W.beginner },
  ];
  return (
    <div className="mm-pad mm-wf">
      <div className="mm-wf-head">
        <span className="mm-hig-title">웨비나</span>
        <span className="mk-meta mk-num mm-pop" key={shown.length}>
          영상 {shown.length}개
        </span>
      </div>
      <div className="mm-wf-filters">
        {filters.map((f) => (
          <span
            key={f.k}
            className={`mm-wf-filter${f.on ? " mk-accent" : ""} mm-press${f.at > 0 && pressed(t, f.at) ? " is-down" : ""}`}
          >
            <span className="mm-wf-fk">{f.k}</span>
            <span className="mm-pop" key={f.v}>
              {f.v}
            </span>
          </span>
        ))}
      </div>
      <ul className="mm-wf-grid">
        {shown.map((v) => (
          <li key={v.title} className="mm-wf-card mk-card mm-pop">
            <span className={`mm-wf-thumb${v.guest ? " is-guest" : ""}`}>
              {v.guest ? <UserId size={18} aria-hidden /> : <Play size={16} aria-hidden />}
              {v.guest && <span className="mm-wf-badge">외부 연사</span>}
              {v.fresh && <span className="mm-wf-badge">NEW</span>}
            </span>
            <span className="mm-wf-body">
              <span className="mm-wf-title">{v.title}</span>
              <span className="mm-wf-tags">
                <span className={`mm-wf-tag${bridge && v.field === "교량" ? " is-hit" : ""}`}>{v.field}</span>
                <span className={`mm-wf-tag${beginner && v.level === "입문" ? " is-hit" : ""}`}>{v.level}</span>
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export const FILTER_SCENE: SceneDef = {
  loop: W_DONE + 2400,
  done: W_DONE,
  alt: "웨비나 목록 네 개에서 분야 필터로 교량을 고르면 세 개로, 난이도 필터로 입문을 고르면 두 개로 좁혀지고, 남은 카드의 교량, 입문 태그가 필터와 같이 표시되는 예시 화면. 외부 연사가 나오는 영상은 썸네일에 외부 연사 표시가 있습니다.",
  render: (p) => <FilterScene {...p} />,
};

/* ---------- exp-3-8: 과제 시작, 파일 제출, 전문가 검토, 인증서 ---------- */
const L = { start: 900, file: 1500, submit: 2300, review: 2400, reviewed: 3900, cert: 4100 };
const L_DONE = L.cert + 400;
const STEP_NAMES = ["과제 시작", "제출 완료", "전문가 검토", "인증서 발급"];

function LearnScene({ t }: { t: number }) {
  const started = t >= L.start;
  const hasFile = t >= L.file;
  const submitted = t >= L.submit;
  const reviewed = t >= L.reviewed;
  const cert = ease(seg(t, L.cert, L.cert + 400));
  const states = [
    started ? "done" : "todo",
    submitted ? "done" : "todo",
    reviewed ? "done" : submitted ? "now" : "todo",
    t >= L.cert ? "done" : "todo",
  ];
  return (
    <div className="mm-pad mm-learn">
      <div className="mk-card mm-task">
        <span className="mk-meta">과제</span>
        <span className="mk-section">단순한 보 구조 해석하기</span>
        <div className="mm-file" data-on={hasFile ? "true" : undefined}>
          <FileText size={16} aria-hidden />
          <span className="mk-body mk-num">{hasFile ? "report-sample.pdf" : "파일을 올려 주세요"}</span>
        </div>
        {!started ? (
          <span className={`mk-btn mk-btn--primary mm-press${pressed(t, L.start) ? " is-down" : ""}`}>과제 시작</span>
        ) : (
          <span
            className={`mk-btn mm-press ${submitted ? "mk-btn--secondary" : "mk-btn--primary"}${pressed(t, L.submit) ? " is-down" : ""}`}
          >
            <Upload size={16} aria-hidden />
            {submitted ? "제출했어요" : "제출하기"}
          </span>
        )}
      </div>
      <div className="mm-side">
        <ol className="mm-steps">
          {STEP_NAMES.map((n, i) => (
            <li key={n} data-state={states[i]}>
              <span className="mm-dot">{states[i] === "done" && <Check size={12} aria-hidden />}</span>
              <span className="mk-body">{n}</span>
              {states[i] === "now" && <span className="mk-meta mm-dots">검토 중</span>}
            </li>
          ))}
        </ol>
        <div
          className="mm-cert mk-accent"
          style={{ opacity: cert, transform: `translateY(${(1 - cert) * 12}px)` }}
        >
          <Award size={20} aria-hidden />
          <span className="mk-section">인증서</span>
          <span className="mk-meta">단순한 보 구조 해석하기</span>
        </div>
      </div>
    </div>
  );
}

export const LEARN_SCENE: SceneDef = {
  loop: L_DONE + 2200,
  done: L_DONE,
  alt: "과제 시작을 누르고 report-sample.pdf를 제출하면 전문가 검토 단계를 거쳐 인증서가 나오는 예시 화면.",
  render: (p) => <LearnScene {...p} />,
};

/** slug별 장면. 아직 없는 slug는 움직이는 예시 화면 없이 글만 보여 줍니다. */
export const SCENES: Record<string, SceneDef> = {
  "exp-1-1": G.EXP_1_1,
  "exp-1-2": G.EXP_1_2,
  "exp-1-3": G.EXP_1_3,
  "exp-1-4": G.EXP_1_4,
  "exp-1-7": G.EXP_1_7,
  "exp-2-1": A.EXP_2_1,
  "exp-2-2": A.EXP_2_2,
  "exp-2-3": A.EXP_2_3,
  "exp-2-4": EMAIL_SCENE,
  "exp-2-5": A.EXP_2_5,
  "exp-2-6": A.EXP_2_6,
  "exp-2-7": A.EXP_2_7,
  "exp-2-8": A.EXP_2_8,
  "exp-2-9": A.EXP_2_9,
  "exp-2-10": A.EXP_2_10,
  "exp-3-1": L2.EXP_3_1,
  "exp-3-2": FILTER_SCENE,
  "exp-3-3": L2.EXP_3_3,
  "exp-3-4": L2.EXP_3_4,
  "exp-3-5": L2.EXP_3_5,
  "exp-3-6": L2.EXP_3_6,
  "exp-3-7": L2.EXP_3_7,
  "exp-3-8": LEARN_SCENE,
  "exp-3-9": L2.EXP_3_9,
  "exp-3-10": L2.EXP_3_10,
  "exp-3-11": L2.EXP_3_11,
  "exp-3-12": L2.EXP_3_12,
  "exp-3-13": L2.EXP_3_13,
  "exp-4-1": GR.EXP_4_1,
  "exp-4-2": GR.EXP_4_2,
  "exp-4-3": GR.EXP_4_3,
  "exp-4-4": GR.EXP_4_4,
  "exp-4-5": CLAP_SCENE,
  "exp-4-6": GR.EXP_4_6,
  "exp-4-7": GR.EXP_4_7,
  "exp-4-8": GR.EXP_4_8,
  "exp-5-1": MK.EXP_5_1,
  "exp-5-2": MK.EXP_5_2,
  "exp-5-3": MK.EXP_5_3,
  "exp-5-4": MK.EXP_5_4,
  "exp-5-5": MK.EXP_5_5,
  "exp-5-6": MK.EXP_5_6,
  "exp-5-7": MK.EXP_5_7,
  "exp-5-8": MK.EXP_5_8,
  "exp-5-9": MK.EXP_5_9,
  "exp-6-1": P.EXP_6_1,
  "exp-6-2": P.EXP_6_2,
  "exp-6-3": P.EXP_6_3,
  "exp-6-4": P.EXP_6_4,
  "exp-7-1": O.EXP_7_1,
  "exp-7-2": O.EXP_7_2,
  "exp-7-3": O.EXP_7_3,
  "exp-7-6": O.EXP_7_6,
  "exp-7-7": O.EXP_7_7,
  // exp-7-8 영어 발표는 히봉 요청대로 글만 보여 줍니다.
};

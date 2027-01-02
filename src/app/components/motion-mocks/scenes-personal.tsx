/** 개인 프로젝트 분야의 움직이는 예시 화면. 금액과 칼로리, 점수는 모두 예시입니다. */

import { pressed, typed } from "./Stage";
import { Bubble, Fx, on, Pill, scene, Seg, Toggle } from "./kit";

/* exp-6-1: 출퇴근 시간과 자금 기준을 켜면 점수가 바뀌면서 단지 A, B, C의 순서가 다시 정해집니다. */
const H = { commute: 1000, money: 2200 };
const SCORES = [
  { n: "단지 A", s: [72, 64, 58] },
  { n: "단지 B", s: [68, 74, 70] },
  { n: "단지 C", s: [60, 70, 81] },
];
export const EXP_6_1 = scene(
  H.money + 800,
  "청약 결정 보드에서 출퇴근 시간 기준과 자금 기준을 차례로 켜면 단지 A, B, C의 점수가 바뀌면서 순서가 다시 정해지는 예시 화면. 점수는 예시입니다.",
  ({ t }) => {
    const step = on(t, H.money) ? 2 : on(t, H.commute) ? 1 : 0;
    const rows = [...SCORES].sort((a, b) => b.s[step] - a.s[step]);
    return (
      <div className="mm-pad mm-split">
        <div className="mm-box mm-col">
          <span className="mk-section">판단 기준</span>
          <Toggle label="출퇴근 시간" value={step >= 1} />
          <Toggle label="자금 기준" value={step >= 2} />
        </div>
        <div className="mm-rank">
          {SCORES.map((r) => {
            const idx = rows.indexOf(r);
            return (
              <div
                key={r.n}
                className={`mm-box mm-rank-row${idx === 0 ? " mk-accent" : ""}`}
                style={{ transform: `translateY(${idx * 56}px)` }}
              >
                <span className="mk-meta mk-num">{idx + 1}위</span>
                <span className="mk-body mm-strong mm-grow">{r.n}</span>
                <span className="mk-body mk-num">{r.s[step]}점</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  },
);

/* exp-6-2: "라멘 3,200엔 내가 냄"을 보내면 합계가 늘고 다음에 낼 사람이 바뀝니다. */
const MSG = "라멘 3,200엔 내가 냄";
const TK = { type: 600, per: 110, send: 600 + MSG.length * 110 + 300 };
export const EXP_6_2 = scene(
  TK.send + 700,
  "여행 지출 장부에 라멘 3,200엔 내가 냄이라고 채팅을 보내면 합계가 3,200엔 늘고 다음에 낼 사람이 친구 A로 바뀌는 예시 화면. 금액은 예시입니다.",
  ({ t }) => {
    const sent = on(t, TK.send);
    const draft = sent ? "" : typed(MSG, t, TK.type, TK.per);
    return (
      <div className="mm-pad mm-split">
        <div className="mm-col mm-chat-col">
          <Bubble show={sent} me>
            {MSG}
          </Bubble>
          <span className="mm-field mm-chat-input">{draft || <span className="mm-sub">지출을 한 줄로 적어 주세요</span>}</span>
        </div>
        {/* 장부 카드: 합계를 크게, 다음에 낼 사람은 칸 대신 동그란 얼굴 표시와 이름으로 */}
        <div className="mk-card mm-ledger">
          <span className="mk-meta">도쿄 여행 합계</span>
          <span className="mk-title mk-num mm-pop" key={sent ? "a" : "b"}>
            {sent ? "15,200엔" : "12,000엔"}
          </span>
          <span className="mm-ledger-next">
            <span className={`mm-ledger-face mm-pop${sent ? " mk-accent" : ""}`} key={sent ? "c" : "d"} aria-hidden>
              {sent ? "A" : "나"}
            </span>
            <span className="mm-ledger-who">
              <span className="mk-meta">다음에 낼 사람</span>
              <span className="mm-ledger-name mm-pop" key={sent ? "e" : "f"}>
                {sent ? "친구 A" : "나"}
              </span>
            </span>
          </span>
        </div>
      </div>
    );
  },
);

/* exp-6-3: 먹은 것을 적으면 음식별 칼로리가 나오고 오늘 남은 칼로리가 줄어듭니다. */
const FOOD = "현미밥 한 공기랑 닭가슴살";
const FT = { type: 500, per: 90, calc: 500 + FOOD.length * 90 + 400 };
export const EXP_6_3 = scene(
  FT.calc + 900,
  "식단 기록 앱에 현미밥 한 공기랑 닭가슴살이라고 적으면 음식별 칼로리가 나오고 오늘 남은 칼로리가 줄어드는 예시 화면. 칼로리는 예시입니다.",
  ({ t }) => {
    const done = on(t, FT.calc);
    const left = done ? 0.42 : 0.7;
    return (
      <div className="mm-center">
        <div className="mk-card mm-login">
          <span className="mm-row-gap mm-between">
            <span className="mk-section">오늘의 식단</span>
          </span>
          <span className="mm-field">{typed(FOOD, t, FT.type, FT.per) || <span className="mm-sub">먹은 것을 적어 주세요</span>}</span>
          <Fx show={done} className="mm-col mm-gap2">
            <span className="mm-row-gap mm-between">
              <span className="mk-body">현미밥 한 공기</span>
              <span className="mk-body mk-num">300kcal</span>
            </span>
            <span className="mm-row-gap mm-between">
              <span className="mk-body">닭가슴살</span>
              <span className="mk-body mk-num">165kcal</span>
            </span>
          </Fx>
          <span className="mm-row-gap mm-between">
            <span className="mk-meta">오늘 남은 칼로리</span>
            <span className="mk-body mm-strong mk-num mm-pop" key={done ? "a" : "b"}>
              {done ? "735kcal" : "1,200kcal"}
            </span>
          </span>
          <span className="mm-bar-track">
            <span className="mm-bar-fill mm-fill-accent" style={{ transform: `scaleX(${left})` }} />
          </span>
        </div>
      </div>
    );
  },
);

/* exp-6-4: 운동, 독서, 콘텐츠를 차례로 고르면 월별 막대그래프가 바뀝니다. */
const KINDS = ["운동", "독서", "콘텐츠"];
const KT = [0, 1500, 3000];
const DATA = [
  [6, 9, 7, 10, 8, 11],
  [3, 4, 2, 5, 4, 6],
  [8, 6, 9, 7, 10, 8],
];
export const EXP_6_4 = scene(
  KT[2] + 800,
  "생활 기록 대시보드에서 운동, 독서, 콘텐츠를 차례로 고르면 1월부터 6월까지의 월별 막대그래프가 그 기록으로 바뀌는 예시 화면. 막대 길이는 예시입니다.",
  ({ t }) => {
    const i = KT.filter((x) => t >= x).length - 1;
    const down = KT.findIndex((x) => x > 0 && pressed(t, x));
    return (
      <div className="mm-pad mm-center-col">
        <div className="mm-row-gap mm-mb">
          <Seg options={KINDS} sel={i} down={down} />
        </div>
        <div className="mm-chart">
          {DATA[i].map((v, m) => (
            <span key={m} className="mm-chart-col">
              <span className="mm-chart-track">
                <span className="mm-chart-bar" style={{ height: `${v * 10}%` }} />
              </span>
              <span className="mk-meta mk-num">{m + 1}월</span>
            </span>
          ))}
        </div>
      </div>
    );
  },
);


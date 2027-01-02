/** 개선과 검증 분야의 움직이는 예시 화면 (exp-4-5는 scenes.tsx) */
import { ArrowRight, Check, Info } from "../mockups/icons";
import { ease, pressed, seg } from "./Stage";
import { Btn, Fx, on, Phone, Pill, scene, Seg } from "./kit";

/* exp-4-1: 개편 전 행사 페이지(큰 배너와 긴 목록)에서 개편 후 페이지(캘린더와 그날 행사)로 바뀌고,
   캘린더에서 18일을 누르면 그날 행사가 나옵니다. 필터는 그리지 않습니다. */
const CAL = { after: 1800, press: 3000, list: 3200 };
const EVENT_DAYS = [4, 11, 18, 24];
export const EXP_4_1 = scene(
  CAL.list + 500,
  "개편 전 행사 페이지는 큰 배너 아래에 행사가 길게 이어지고, 개편 후 페이지는 6월 캘린더가 중심이 되어 18일을 누르면 그날의 행사 A와 행사 B가 나오는 예시 화면.",
  ({ t }) => {
    const after = on(t, CAL.after);
    const x = ease(seg(t, CAL.after, CAL.after + 450));
    const picked = on(t, CAL.press);
    return (
      <div className="mm-pad mm-ab">
        <div className="mm-ab-tabs" role="presentation">
          <span className="mm-ab-thumb" style={{ transform: `translateX(${x * 100}%)` }} />
          <span className={`mm-ab-tab${after ? "" : " is-on"}`}>개편 전</span>
          <span className={`mm-ab-tab${after ? " is-on" : ""}`}>개편 후</span>
        </div>
        {!after ? (
          <div className="mm-ab-before mk-card" key="before">
            <span className="mm-ab-banner">
              <span className="mm-hig-name">행사 안내</span>
              <span className="mm-hig-sub">큰 배너가 화면 대부분을 차지해요</span>
            </span>
            {["행사 A", "행사 B", "행사 C"].map((n) => (
              <span key={n} className="mm-ab-row">
                <span className="mk-body">{n}</span>
                <i className="mm-sk-line mm-sk-short" />
              </span>
            ))}
          </div>
        ) : (
          <div className="mm-cal-wrap mm-rise" key="after">
            <div className="mm-cal">
              <span className="mk-section mm-cal-title">6월</span>
              {["월", "화", "수", "목", "금", "토", "일"].map((d) => (
                <span key={d} className="mk-meta mm-cal-dow">
                  {d}
                </span>
              ))}
              {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => (
                <span
                  key={d}
                  className={`mm-cal-day mk-num mm-press${d === 18 && picked ? " is-sel" : ""}${d === 18 && pressed(t, CAL.press) ? " is-down" : ""}`}
                >
                  {d}
                  {EVENT_DAYS.includes(d) && <i className="mm-cal-dot" />}
                </span>
              ))}
            </div>
            <Fx show={on(t, CAL.list)} className="mm-col mm-cal-list">
              <span className="mk-body mm-strong">6월 18일 행사</span>
              <span className="mm-box mm-row-gap mm-tight-row">
                <span className="mk-body mm-grow">행사 A</span>
                <span className="mk-meta">지역 A</span>
              </span>
              <span className="mm-box mm-row-gap mm-tight-row">
                <span className="mk-body mm-grow">행사 B</span>
                <span className="mk-meta">지역 B</span>
              </span>
            </Fx>
          </div>
        )}
      </div>
    );
  },
);

/* exp-4-2: 배포 전에 가설과 판정 기준을 적고, 4주 뒤 기준 충족과 기준 미달을 하나씩 표시합니다. */
const HY = { rows: [500, 900, 1300], later: 2000, marks: [2500, 3000, 3500] };
const RESULTS = ["기준 충족", "기준 충족", "기준 미달"];
export const EXP_4_2 = scene(
  HY.marks[2] + 400,
  "배포 전에 가설 1, 2, 3과 판정 기준을 적어 두고, 4주 뒤 기준 충족, 기준 충족, 기준 미달을 하나씩 표시하며 기준 미달도 그대로 남기는 예시 화면.",
  ({ t }) => (
    <div className="mm-pad mm-center-col">
      <div className="mm-box mm-hypo mm-w-wide">
        <span className="mk-meta">배포 전</span>
        <span className="mk-meta mm-hypo-right">
          <Fx show={on(t, HY.later)} as="span">
            4주 뒤
          </Fx>
        </span>
        {[1, 2, 3].map((n, i) => (
          <div key={n} className="mm-hypo-row">
            <Fx show={on(t, HY.rows[i])} className="mm-col mm-gap2">
              <span className="mk-body mm-strong">가설 {n}</span>
              <span className="mk-meta">판정 기준 {n}</span>
            </Fx>
            <span className="mm-hypo-right">
              <Fx show={on(t, HY.marks[i])} as="span">
                <Pill strong={RESULTS[i] === "기준 충족"} accent={RESULTS[i] === "기준 미달"}>
                  {RESULTS[i] === "기준 충족" && <Check size={12} aria-hidden />}
                  {RESULTS[i]}
                </Pill>
              </Fx>
            </span>
          </div>
        ))}
      </div>
    </div>
  ),
);

/* exp-4-3: 날짜가 지나면서 행사 상태가 예정, 진행 중, 종료로 저절로 바뀝니다. */
const DAYS = [10, 11, 12];
const DT = [0, 1300, 2600];
const EVENTS = [
  { n: "행사 A", d: 11 },
  { n: "행사 B", d: 12 },
];
const statusOf = (today: number, d: number) => (today < d ? "예정" : today === d ? "진행 중" : "종료");
export const EXP_4_3 = scene(
  DT[2] + 600,
  "오늘 날짜가 6월 10일, 11일, 12일로 지나는 동안 행사 A와 행사 B의 상태가 예정, 진행 중, 종료로 저절로 바뀌는 예시 화면.",
  ({ t }) => {
    const today = DAYS[DT.filter((x) => t >= x).length - 1];
    return (
      <div className="mm-pad mm-center-col">
        <span className="mm-mb mm-pop" key={today}>
          <Pill strong>오늘: 6월 {today}일</Pill>
        </span>
        <ul className="mm-rows mm-w-mid">
          {EVENTS.map((e) => {
            const s = statusOf(today, e.d);
            return (
              <li key={e.n} className="mk-card mm-row">
                <span className="mk-meta mk-num">6월 {e.d}일</span>
                <span className="mk-body mm-row-title">{e.n}</span>
                <span className="mm-pop" key={s}>
                  <Pill strong={s === "진행 중"} accent={s === "종료" && e.d === 11}>
                    {s}
                  </Pill>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    );
  },
);

/* exp-4-4: 휴대폰 화면에서 가려져 있던 참여 버튼이 첫 화면으로 올라오고, 그 앞에 무료 안내가 붙습니다. */
const UP = { move: 1100, moveEnd: 2000, free: 2300 };
export const EXP_4_4 = scene(
  UP.free + 500,
  "휴대폰 화면 아래에 가려져 있던 참여하기 버튼이 첫 화면으로 올라오고, 그 앞에 무료로 참여할 수 있다는 안내가 붙는 예시 화면.",
  ({ t }) => {
    const m = ease(seg(t, UP.move, UP.moveEnd));
    return (
      <div className="mm-center">
        <Phone>
          <div className="mm-phone-page">
            <span className="mk-section">캠페인 A</span>
            <span className="mk-meta">수상자를 응원해 주세요.</span>
            <span className="mm-phone-hero" />
            <span className="mm-phone-fold mk-meta">첫 화면 끝</span>
          </div>
          <div className="mm-phone-cta" style={{ top: `calc(${100 - m * 44}% + ${(1 - m) * 40}px)` }}>
            <Fx show={on(t, UP.free)} as="span" className="mk-meta mm-free">
              무료로 참여할 수 있어요
            </Fx>
            <Btn accent>참여하기</Btn>
          </div>
        </Phone>
      </div>
    );
  },
);

/* exp-4-6: 방문, 로그인과 가입, 시작, 완료 막대가 차례로 그려집니다. 숫자는 쓰지 않습니다. */
const STAGES = [
  { n: "방문", w: 1 },
  { n: "로그인과 가입", w: 0.62 },
  { n: "시작", w: 0.4 },
  { n: "완료", w: 0.2 },
];
const BR = [700, 1200, 1700, 2200];
export const EXP_4_6 = scene(
  BR[3] + 900,
  "학습 플랫폼 리포트 한 화면에 방문, 로그인과 가입, 시작, 완료 막대가 위에서부터 차례로 그려지는 예시 화면. 막대 길이는 예시입니다.",
  ({ t }) => (
    <div className="mm-pad mm-center-col">
      <div className="mm-box mm-col mm-w-wide">
        <span className="mm-row-gap mm-between">
          <span className="mk-section">학습 플랫폼 리포트</span>
        </span>
        {STAGES.map((s, i) => (
          <div key={s.n} className="mm-funnel-row">
            <span className="mk-body">{s.n}</span>
            <span className="mm-bar-track">
              <span
                className={`mm-bar-fill${i === 2 ? " mm-fill-accent" : ""}`}
                style={{ transform: `scaleX(${on(t, BR[i]) ? s.w : 0})` }}
              />
            </span>
          </div>
        ))}
      </div>
    </div>
  ),
);

/* exp-4-7: 월요일부터 금요일까지 차례로 켜지고 지표 브리핑이 도착합니다. */
const WD = ["월", "화", "수", "목", "금"];
const WT = [500, 900, 1300, 1700, 2100];
const BRIEF = 2600;
export const EXP_4_7 = scene(
  BRIEF + 500,
  "월요일부터 금요일까지 요일이 차례로 켜지고 지표 브리핑이 도착하며, 평소와 다른 항목 하나와 그 원인 후보가 표시되는 예시 화면.",
  ({ t }) => (
    <div className="mm-pad mm-center-col">
      <div className="mm-row-gap mm-mb">
        {WD.map((d, i) => (
          <span key={d} className={`mm-day${on(t, WT[i]) ? " is-on" : ""}`}>
            {d}
          </span>
        ))}
      </div>
      <Fx show={on(t, BRIEF)} className="mm-box mm-col mm-w-mid">
        <span className="mk-section">오늘의 지표 브리핑</span>
        <span className="mm-row-gap mm-between">
          <span className="mk-body">지표 A</span>
          <Pill>평소와 같음</Pill>
        </span>
        <span className="mm-row-gap mm-between mm-odd mk-accent">
          <span className="mk-body mm-strong">지표 B</span>
          <span className="mk-body">평소와 다름</span>
        </span>
        <span className="mm-row-gap">
          <Info size={16} aria-hidden />
          <span className="mk-body">원인 후보: 유입 경로 A</span>
        </span>
      </Fx>
    </div>
  ),
);

/* exp-4-8: 문의 목적에서 기술 문의를 고르면 기술 지원 사이트로 안내합니다. */
const IQ = { press: 1300, guide: 1600 };
export const EXP_4_8 = scene(
  IQ.guide + 500,
  "문의 폼에서 문의 목적으로 기술 문의를 고르면 기술 지원 사이트로 가는 안내가 나오는 예시 화면.",
  ({ t }) => (
    <div className="mm-center">
      <div className="mk-card mm-login">
        <span className="mk-section">문의하기</span>
        <span className="mm-field-label">문의 목적</span>
        <Seg options={["구매 문의", "기술 문의"]} sel={on(t, IQ.press) ? 1 : 0} down={pressed(t, IQ.press) ? 1 : -1} />
        <Fx show={on(t, IQ.guide)} className="mm-col mm-box">
          <span className="mk-body">기술 문의는 기술 지원 사이트에서 도와드려요.</span>
          <span>
            <Btn accent>
              기술 지원 사이트로 가기
              <ArrowRight size={16} aria-hidden />
            </Btn>
          </span>
        </Fx>
      </div>
    </div>
  ),
);

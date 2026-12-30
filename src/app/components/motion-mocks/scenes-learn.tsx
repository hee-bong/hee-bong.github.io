/** 학습과 콘텐츠 분야의 움직이는 예시 화면 (exp-3-2, exp-3-8은 scenes.tsx) */
import { Award, Check, Pause, Play, Upload } from "../mockups/icons";
import { ease, pressed, seg, typed } from "./Stage";
import { Btn, CheckLine, Fx, on, Pill, scene, Seg, Win } from "./kit";

/* exp-3-1: 연사 직함을 한 번 고치면 연결된 웨비나 세 개의 직함이 함께 바뀝니다. */
const SP = { type: 900, per: 110, save: 2200, sync: 2500 };
export const EXP_3_1 = scene(
  SP.sync + 700,
  "연사 A의 정보에서 직함을 엔지니어에서 수석 엔지니어로 한 번 고치고 저장하면, 연결된 웨비나 세 개에 보이는 연사 직함이 함께 바뀌는 예시 화면.",
  ({ t }) => {
    const v = typed("수석 엔지니어", t, SP.type, SP.per);
    const synced = on(t, SP.sync);
    return (
      <div className="mm-pad mm-split">
        <div className="mm-box mm-col">
          <span className="mk-section">연사 A</span>
          <span className="mm-field-label">직함</span>
          <span className="mm-field mk-accent">{v || "엔지니어"}</span>
          <span>
            <Btn kind="primary" down={pressed(t, SP.save)}>
              저장
            </Btn>
          </span>
        </div>
        <ul className="mm-col">
          {["웨비나 A", "웨비나 B", "웨비나 C"].map((w, i) => (
            <li key={w} className="mm-box mm-col mm-tight">
              <span className="mk-body mm-strong">{w}</span>
              <span className="mk-meta mm-pop" key={synced ? "n" : "o"} style={{ animationDelay: `${i * 100}ms` }}>
                연사 A, {synced ? "수석 엔지니어" : "엔지니어"}
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  },
);

/* exp-3-3: 보고 있는 영상의 주제 태그가 켜지고, 같은 태그가 있는 콘텐츠에 추천 표시가 붙습니다. */
const TG = { on: 1000, rec: 1600 };
const CONTENTS = [
  { n: "교량 해석 결과 읽기", tag: "교량" },
  { n: "건물 하중 기초", tag: "건축" },
  { n: "교량 모델 점검하기", tag: "교량" },
];
export const EXP_3_3 = scene(
  TG.rec + 2 * 250 + 400,
  "보고 있는 영상의 주제 태그 교량이 켜지고, 같은 교량 태그가 있는 콘텐츠 두 개에 추천 표시가 붙는 예시 화면.",
  ({ t }) => (
    <div className="mm-pad">
      <div className="mm-box mm-row-gap mm-mb">
        <span className="mm-play">
          <Play size={16} aria-hidden />
        </span>
        <span className="mk-body mm-strong mm-grow">교량 모델링 시작하기</span>
        <span className={`mk-chip mk-chip--accent mm-chip-sm`} aria-pressed={on(t, TG.on)}>
          {on(t, TG.on) && <Check size={16} aria-hidden />}교량
        </span>
      </div>
      <span className="mk-meta">다른 콘텐츠</span>
      <ul className="mm-rows mm-mt4">
        {CONTENTS.map((c, i) => (
          <li key={c.n} className="mk-card mm-row">
            <span className="mk-body mm-row-title">{c.n}</span>
            <span className="mk-tag">{c.tag}</span>
            {c.tag === "교량" && (
              <Fx show={on(t, TG.rec + i * 250)} as="span">
                <Pill strong>추천</Pill>
              </Fx>
            )}
          </li>
        ))}
      </ul>
    </div>
  ),
);

/* exp-3-4: 사용자가 이메일을 넣고 영상을 신청하면 담당자 화면의 연락처에 신청한 영상이 기록됩니다. */
const AP = { type: 700, per: 80, apply: 2400, rec: 2800 };
export const EXP_3_4 = scene(
  AP.rec + 500,
  "왼쪽 사용자 화면에서 이메일 sample@example.com을 넣고 웨비나 A를 신청하면, 오른쪽 담당자 화면의 연락처에 신청한 영상 웨비나 A가 기록되는 예시 화면.",
  ({ t }) => {
    const e = typed("sample@example.com", t, AP.type, AP.per);
    return (
      <div className="mm-pad mm-split">
        <Win>
          <span className="mk-section">웨비나 A 시청 신청</span>
          <span className="mm-field-label">이메일</span>
          <span className="mm-field mk-num">{e || <span className="mm-sub">이메일을 입력해 주세요</span>}</span>
          <span>
            <Btn kind="primary" down={pressed(t, AP.apply)}>
              신청
            </Btn>
          </span>
        </Win>
        <div className="mm-box mm-col">
          <span className="mk-meta">담당자 화면, 연락처</span>
          <span className="mk-body mm-strong mk-num">sample@example.com</span>
          <span className="mk-meta">신청한 영상</span>
          <Fx show={on(t, AP.rec)} className="mm-row-gap">
            <Pill accent>웨비나 A</Pill>
          </Fx>
        </div>
      </div>
    );
  },
);

/* exp-3-5: 영상이 재생되지 않는 나라에서 안내와 대체 영상 링크가 나오고, 링크를 누르면 재생됩니다. */
const BL = { notice: 900, press: 2300, play: 2500 };
export const EXP_3_5 = scene(
  BL.play + 1000,
  "영상이 재생되지 않는 나라에서 재생할 수 없다는 안내 문구와 대체 영상 링크가 나오고, 링크를 누르면 영상이 재생되는 예시 화면.",
  ({ t }) => {
    const playing = on(t, BL.play);
    const p = ease(seg(t, BL.play, BL.play + 1000));
    return (
      <div className="mm-pad mm-center-col">
        <div className="mm-player">
          {playing ? (
            <span className="mm-player-icon">
              <Pause size={20} aria-hidden />
            </span>
          ) : (
            <Fx show={on(t, BL.notice)} className="mm-player-msg">
              <span className="mk-body">이 나라에서는 영상을 재생할 수 없어요.</span>
              <span className={`mk-link mk-body mm-press mm-underline${pressed(t, BL.press) ? " is-down" : ""}`}>
                대체 영상 보기
              </span>
            </Fx>
          )}
          <span className="mm-player-track">
            <span className="mm-player-fill" style={{ transform: `scaleX(${0.4 * p})` }} />
          </span>
        </div>
        <span className="mk-body mm-strong mm-mt">웨비나 A</span>
      </div>
    );
  },
);

/* exp-3-6: 언어별로 따로 나오던 같은 웨비나가 하나로 묶이고, 브라우저 언어에 맞는 제목으로 바뀝니다. */
const LG = { merge: 1100, mergeEnd: 1800, lang: 2600 };
export const EXP_3_6 = scene(
  LG.lang + 500,
  "목록에 영어와 베트남어로 따로 나오던 같은 웨비나가 하나로 묶이고, 브라우저 언어가 베트남어일 때 베트남어 제목으로 바뀌는 예시 화면.",
  ({ t }) => {
    const m = ease(seg(t, LG.merge, LG.mergeEnd));
    const vi = on(t, LG.lang);
    return (
      <div className="mm-pad">
        <div className="mm-row-gap mm-mb">
          <span className="mk-section">웨비나 목록</span>
          <Fx show={vi} as="span">
            <Pill>브라우저 언어: Tiếng Việt</Pill>
          </Fx>
        </div>
        <div className="mm-stack">
          <div className="mk-card mm-row mm-stack-row" style={{ transform: `translateY(${22 * m}px)`, opacity: 1 - m }}>
            <span className="mk-body mm-row-title">Webinar A</span>
            <span className="mk-tag">English</span>
          </div>
          <div className="mk-card mm-row mm-stack-row" style={{ transform: `translateY(${-22 * m}px)`, opacity: 1 - m }}>
            <span className="mk-body mm-row-title">Hội thảo A</span>
            <span className="mk-tag">Tiếng Việt</span>
          </div>
          <div className="mk-card mm-row mm-stack-one mk-accent" style={{ opacity: m }}>
            <span className="mk-body mm-row-title mm-pop" key={vi ? "vi" : "en"}>
              {vi ? "Hội thảo A" : "Webinar A"}
            </span>
            <span className="mk-tag">English</span>
            <span className="mk-tag">Tiếng Việt</span>
          </div>
        </div>
        <ul className="mm-rows mm-mt">
          <li className="mk-card mm-row">
            <span className="mk-body mm-row-title">Webinar B</span>
            <span className="mk-tag">English</span>
          </li>
        </ul>
      </div>
    );
  },
);

/* exp-3-7: 운영 업무 네 가지의 담당이 본사에서 해외 법인으로 하나씩 넘어갑니다. */
const JOBS = ["콘텐츠 등록", "콘텐츠 관리", "폼 설정", "페이지 발행"];
const JT = [900, 1600, 2300, 3000];
export const EXP_3_7 = scene(
  JT[3] + 500,
  "콘텐츠 등록, 콘텐츠 관리, 폼 설정, 페이지 발행의 담당이 본사에서 해외 법인으로 하나씩 넘어가는 예시 화면.",
  ({ t }) => (
    <div className="mm-pad mm-center-col">
      <div className="mm-box mm-handover mm-w-mid">
        <span className="mk-meta">업무</span>
        <span className="mk-meta">본사</span>
        <span className="mk-meta">해외 법인</span>
        {JOBS.map((j, i) => {
          const moved = on(t, JT[i]);
          return (
            <div key={j} className="mm-handover-row">
              <span className="mk-body">{j}</span>
              <span className="mm-slot">{!moved && <Pill>담당</Pill>}</span>
              <span className="mm-slot">
                {moved && (
                  <span className="mm-pop">
                    <Pill strong>담당</Pill>
                  </span>
                )}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  ),
);

/* exp-3-9: 검토자가 통과를 누르면 옆의 사용자 화면 상태가 검토 중에서 통과로 바뀝니다. */
const RV = { press: 1500, change: 1700 };
export const EXP_3_9 = scene(
  RV.change + 500,
  "왼쪽 검토자 화면에서 통과를 누르면 오른쪽 사용자 화면의 과제 상태가 검토 중에서 통과로 바뀌는 예시 화면.",
  ({ t }) => (
    <div className="mm-pad mm-split">
      <div className="mm-box mm-col">
        <span className="mk-meta">검토자 화면</span>
        <span className="mk-body mm-strong mk-num">report-sample.pdf</span>
        <span className="mm-row-gap">
          <Btn>보완 요청</Btn>
          <Btn kind="primary" down={pressed(t, RV.press)}>
            통과
          </Btn>
        </span>
      </div>
      <div className="mm-box mm-col">
        <span className="mk-meta">사용자 화면</span>
        <span className="mk-body mm-strong">단순한 보 구조 해석하기</span>
        <span className="mm-pop" key={on(t, RV.change) ? "p" : "r"}>
          {on(t, RV.change) ? (
            <Pill accent>
              <Check size={12} aria-hidden />
              통과
            </Pill>
          ) : (
            <Pill>검토 중</Pill>
          )}
        </span>
      </div>
    </div>
  ),
);

/* exp-3-10: 시간 순서대로 2026년 8월에 과제형, 12월에 퀴즈와 코스가 열립니다. */
const TL = { start: 600, end: 3600 };
const MONTHS = ["2월", "4월", "6월", "8월", "10월", "12월"];
export const EXP_3_10 = scene(
  TL.end + 400,
  "2026년 2월부터 12월까지의 시간 막대를 따라가며 8월에 과제형이, 12월에 퀴즈와 코스가 열리는 예시 화면.",
  ({ t }) => {
    const p = seg(t, TL.start, TL.end);
    return (
      <div className="mm-pad mm-center-col">
        <span className="mk-meta mm-mb">2026년</span>
        <div className="mm-timeline">
          <span className="mm-tl-line">
            <span className="mm-tl-fill" style={{ transform: `scaleX(${p})` }} />
          </span>
          {MONTHS.map((m, i) => (
            <span key={m} className="mk-meta mm-tl-month" style={{ left: `${(i / 5) * 100}%` }}>
              {m}
            </span>
          ))}
          <Fx show={p >= 0.6} className="mm-tl-card mm-box" style={{ left: "60%" }}>
            <span className="mk-body mm-strong">과제형 열림</span>
          </Fx>
          <Fx show={p >= 1} className="mm-tl-card mm-box mk-accent" style={{ left: "100%" }}>
            <span className="mk-body mm-strong">퀴즈와 코스 열림</span>
          </Fx>
        </div>
      </div>
    );
  },
);

/* exp-3-11: 코스 안의 영상, 퀴즈, 과제를 하나씩 마치면 수료 표시와 인증서가 나옵니다. */
const CO = [900, 1700, 2500, 3100, 3400];
export const EXP_3_11 = scene(
  CO[4] + 400,
  "코스 A 안의 영상, 퀴즈, 과제를 하나씩 마치면 수료 표시와 인증서가 나오는 예시 화면.",
  ({ t }) => (
    <div className="mm-pad mm-split">
      <div className="mm-box mm-col">
        <span className="mm-row-gap mm-between">
          <span className="mk-section">코스 A</span>
          <Fx show={on(t, CO[3])} as="span">
            <Pill strong>수료</Pill>
          </Fx>
        </span>
        <CheckLine done={on(t, CO[0])}>영상</CheckLine>
        <CheckLine done={on(t, CO[1])}>퀴즈</CheckLine>
        <CheckLine done={on(t, CO[2])}>과제</CheckLine>
      </div>
      <Fx show={on(t, CO[4])} className="mm-cert mk-accent">
        <Award size={20} aria-hidden />
        <span className="mk-section">인증서</span>
        <span className="mk-meta">코스 A</span>
      </Fx>
    </div>
  ),
);

/* exp-3-12: 과제 1에서 체험판을 쓴 사용자가 과제 2에서 체험판을 다시 받아 실습을 이어 갑니다. */
const TR = { press: 1700, got: 1900, go: 2600 };
export const EXP_3_12 = scene(
  TR.go + 500,
  "과제 1에서 체험판을 쓴 사용자가 과제 2에서 체험판 받기를 다시 눌러 체험판을 받고 실습을 이어 가는 예시 화면.",
  ({ t }) => (
    <div className="mm-pad mm-split">
      <div className="mm-box mm-col">
        <span className="mk-section">과제 1</span>
        <CheckLine done>체험판으로 실습</CheckLine>
        <Pill>완료</Pill>
      </div>
      <div className="mm-box mm-col">
        <span className="mk-section">과제 2</span>
        {on(t, TR.got) ? (
          <span className="mm-pop mm-col">
            <CheckLine done>체험판을 다시 받았어요</CheckLine>
            <Fx show={on(t, TR.go)} as="span">
              <Btn accent>
                <Upload size={16} aria-hidden />
                실습 이어 하기
              </Btn>
            </Fx>
          </span>
        ) : (
          <span>
            <Btn kind="primary" down={pressed(t, TR.press)}>
              체험판 받기
            </Btn>
          </span>
        )}
      </div>
    </div>
  ),
);

/* exp-3-13: 네 가지 블로그 개편안을 검색 노출, 작업량, 운영 편의 순서로 비교합니다. 뽑힌 안은 보여 주지 않습니다. */
const PLANS = ["모두 합치기", "디자인만 개선", "데이터베이스로 목록 관리", "새 통합 블로그"];
const CRIT = ["검색 노출", "작업량", "운영 편의"];
const CR = [900, 1900, 2900];
export const EXP_3_13 = scene(
  CR[2] + 600,
  "모두 합치기, 디자인만 개선, 데이터베이스로 목록 관리, 새 통합 블로그의 네 가지 안을 검색 노출, 작업량, 운영 편의 순서로 하나씩 비교하는 예시 화면.",
  ({ t }) => {
    const col = CR.filter((x) => t >= x).length - 1;
    return (
      <div className="mm-pad mm-center-col">
        <div className="mm-compare mm-box">
          <span />
          {CRIT.map((c, i) => (
            <span key={c} className={`mk-meta mm-compare-h${i === col ? " mk-accent" : ""}`}>
              {c}
            </span>
          ))}
          {PLANS.map((p) => (
            <div key={p} className="mm-compare-row">
              <span className="mk-body">{p}</span>
              {CRIT.map((c, i) => (
                <span key={c} className="mm-compare-cell">
                  {i <= col && (
                    <span className="mm-pop mk-meta">
                      <Check size={12} aria-hidden /> 비교
                    </span>
                  )}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  },
);

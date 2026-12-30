/** 기타 분야의 움직이는 예시 화면 (exp-7-8 영어 발표는 글만 보여 줍니다) */
import { ArrowDown, FileText } from "../mockups/icons";
import { ease, pressed, seg } from "./Stage";
import { Btn, Bubble, Fx, on, Pill, scene, Seg } from "./kit";

/* exp-7-1: 엔지니어들의 의견이 쌓이다가 하나의 고민으로 모이고, 포트폴리오 기능으로 이어집니다. */
const OP = [
  { who: "엔지니어 A", text: "경력을 한곳에 정리하기 어려워요" },
  { who: "엔지니어 B", text: "한 일을 보여 줄 곳이 없어요" },
  { who: "엔지니어 C", text: "전문성을 설명하기 어려워요" },
];
const OT = { op: [500, 1100, 1700], merge: 2300, mergeEnd: 3000, feature: 3300 };
export const EXP_7_1 = scene(
  OT.feature + 400,
  "구조 엔지니어 A, B, C의 의견이 하나씩 쌓이다가 전문성을 보여 주기 어렵다는 하나의 고민으로 모이고, 포트폴리오 기능으로 이어지는 예시 화면.",
  ({ t }) => {
    const m = ease(seg(t, OT.merge, OT.mergeEnd));
    return (
      <div className="mm-pad mm-center-col">
        <div className="mm-col mm-w-mid mm-opinions" style={{ opacity: 1 - m, transform: `scale(${1 - 0.15 * m})` }}>
          {OP.map((o, i) => (
            <Fx key={o.who} show={on(t, OT.op[i])} className="mm-comment">
              <span className="mk-meta">{o.who}</span>
              <span className="mk-body">{o.text}</span>
            </Fx>
          ))}
        </div>
        <div className="mm-insight" style={{ opacity: m }}>
          <span className="mm-box mm-col mm-gap2">
            <span className="mk-meta">공통 고민</span>
            <span className="mk-section">전문성을 보여 주기 어렵다</span>
          </span>
          <Fx show={on(t, OT.feature)} className="mm-col mm-center-col mm-gap2">
            <span className="mm-arrow">
              <ArrowDown size={16} aria-hidden />
            </span>
            <span className="mm-box mk-accent">
              <span className="mk-section">포트폴리오 기능</span>
            </span>
          </Fx>
        </div>
      </div>
    );
  },
);

/* exp-7-2: 보여 줄 대상과 강조할 점을 고르면 프로젝트 기록으로 만든 포트폴리오 구성이 나옵니다. */
const PP = { who: 800, focus: 1700, out: 2300 };
export const EXP_7_2 = scene(
  PP.out + 600,
  "보여 줄 대상으로 채용 담당자를, 강조할 점으로 설계 기준을 고르면 올려 둔 프로젝트 기록으로 만든 포트폴리오 구성이 나오는 예시 화면.",
  ({ t }) => (
    <div className="mm-pad mm-split">
      <div className="mm-box mm-col">
        <span className="mm-field-label">보여 줄 대상</span>
        <Seg options={["동료", "채용 담당자"]} sel={on(t, PP.who) ? 1 : -1} down={pressed(t, PP.who) ? 1 : -1} />
        <span className="mm-field-label">강조할 점</span>
        <Seg options={["프로젝트 수", "설계 기준"]} sel={on(t, PP.focus) ? 1 : -1} down={pressed(t, PP.focus) ? 1 : -1} />
      </div>
      <Fx show={on(t, PP.out)} className="mm-box mm-col mk-accent">
        <span className="mk-meta">포트폴리오 구성</span>
        <span className="mk-body mm-strong">1. 연도별 프로젝트</span>
        <span className="mk-body mm-strong">2. 주요 설계 기준</span>
        <span className="mk-body mm-strong">3. 프로젝트 A, 프로젝트 B</span>
      </Fx>
    </div>
  ),
);

/* exp-7-3: 질문 하나에 답변, 추천 콘텐츠, 다음 질문이 역할별로 나뉘어 차례로 나옵니다. */
const QA = { q: 500, a: 1400, rec: 2200, next: 3000 };
export const EXP_7_3 = scene(
  QA.next + 500,
  "질문 하나를 보내면 답변 역할, 추천 콘텐츠 역할, 다음 질문 역할이 나뉘어 차례로 답을 내놓는 예시 화면.",
  ({ t }) => (
    <div className="mm-pad mm-chat">
      <Bubble show={on(t, QA.q)} me>
        교량 하중 조건은 어떻게 정하나요?
      </Bubble>
      <Fx show={on(t, QA.a)} className="mm-role">
        <Pill>답변</Pill>
        <span className="mk-body">하중 조건을 정하는 순서를 안내합니다.</span>
      </Fx>
      <Fx show={on(t, QA.rec)} className="mm-role">
        <Pill>추천 콘텐츠</Pill>
        <span className="mm-box mm-row-gap mm-tight-row">
          <FileText size={16} aria-hidden />
          <span className="mk-body">교량에 작용하는 하중</span>
        </span>
      </Fx>
      <Fx show={on(t, QA.next)} className="mm-role">
        <Pill>다음 질문</Pill>
        <span className="mk-chip mk-chip--accent" aria-pressed="true">
          해석 결과는 어떻게 읽나요?
        </span>
      </Fx>
    </div>
  ),
);

/* exp-7-6: 챗봇이 답을 찾지 못하면 다시 질문하기와 문의 남기기를 보여 줍니다. */
const BOT = { q: 500, a: 1600, opts: 2300 };
export const EXP_7_6 = scene(
  BOT.opts + 500,
  "고객 문의 챗봇이 질문에 대한 답을 찾지 못하면 다시 질문하기와 문의 남기기 버튼을 보여 주는 예시 화면.",
  ({ t }) => (
    <div className="mm-pad mm-chat">
      <Bubble show={on(t, BOT.q)} me>
        제품 A 설치 중에 오류가 나요.
      </Bubble>
      <Bubble show={on(t, BOT.a)} who="챗봇">
        죄송해요, 맞는 답을 찾지 못했어요.
      </Bubble>
      <Fx show={on(t, BOT.opts)} className="mm-row-gap">
        <Btn>다시 질문하기</Btn>
        <Btn accent>문의 남기기</Btn>
      </Fx>
    </div>
  ),
);

/* exp-7-7: 글로 쓴 기획서를 보고 서로 다른 화면을 떠올리다가, 시제품이 나오면 같은 화면을 봅니다. */
const PT = { think: 700, proto: 2300, same: 2900 };
function Wire({ v }: { v: "a" | "b" | "p" }) {
  return (
    <span className={`mm-wire mm-wire--${v}`}>
      <i />
      <i />
      <i />
    </span>
  );
}
export const EXP_7_7 = scene(
  PT.same + 500,
  "글로 쓴 기획서를 보고 디자이너와 개발자가 서로 다른 화면을 떠올리다가, 시제품이 나오자 두 사람이 같은 화면을 보는 예시 화면.",
  ({ t }) => {
    const same = on(t, PT.same);
    return (
      <div className="mm-pad mm-proto">
        <div className="mm-proto-person">
          <span className="mk-meta">디자이너</span>
          <Fx show={on(t, PT.think)} className="mm-thought">
            <span className="mm-pop" key={same ? "p" : "a"}>
              <Wire v={same ? "p" : "a"} />
            </span>
          </Fx>
        </div>
        <div className="mm-proto-mid">
          <span className="mm-box mm-row-gap">
            <FileText size={16} aria-hidden />
            <span className="mk-body">기획서</span>
          </span>
          <Fx show={on(t, PT.proto)} className="mm-col mm-center-col mm-gap2">
            <span className="mm-arrow">
              <ArrowDown size={16} aria-hidden />
            </span>
            <span className="mm-box mk-accent mm-col mm-center-col mm-gap2">
              <Wire v="p" />
              <span className="mk-meta">시제품</span>
            </span>
          </Fx>
        </div>
        <div className="mm-proto-person">
          <span className="mk-meta">개발자</span>
          <Fx show={on(t, PT.think)} className="mm-thought">
            <span className="mm-pop" key={same ? "p" : "b"}>
              <Wire v={same ? "p" : "b"} />
            </span>
          </Fx>
        </div>
      </div>
    );
  },
);


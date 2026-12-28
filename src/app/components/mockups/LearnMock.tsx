/**
 * 프로젝트 2. 과제를 제출하고 인증받는 학습 플랫폼.
 * 강조할 한 지점: "전문가 검토 중" 단계 (라벤더 면은 이 단계 하나뿐).
 * 점수, 순위, 완료율, "다시 제출" 버튼은 넣지 않습니다.
 */
import { Award, Check, ChevronRight, FileText } from "lucide-react";
import { Button, DetailCanvas, Icon, MockNav, type MockTheme, ThumbCanvas } from "./Mock";
import "./learn.css";

const NAV = ["과제", "퀴즈", "코스", "내 학습"];
const NAV_THUMB = ["과제", "코스", "내 학습"];

type Step = { name: string; date?: string; state: "done" | "now" | "todo" };
const STEPS: Step[] = [
  { name: "과제 시작", date: "6월 15일", state: "done" },
  { name: "제출 완료", date: "6월 18일", state: "done" },
  { name: "전문가 검토 중", state: "now" },
  { name: "인증서 발급", state: "todo" },
];

const CONDITIONS = ["회의 정보 칸을 넣었어요", "결정 사항과 할 일을 나눴어요", "PDF로 저장해 올렸어요"];

function Steps() {
  return (
    <ol className="ln-steps">
      {STEPS.map((s) => (
        <li key={s.name} data-state={s.state}>
          <span className="ln-mark" aria-hidden="true">
            {s.state === "done" && <Check size={12} strokeWidth={2} />}
          </span>
          <span className="ln-step-text">
            <span className="mk-body">{s.name}</span>
            {s.date && <span className="mk-meta mk-num">{s.date}</span>}
            {s.state === "now" && <span className="ln-now">지금 단계</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}

function Certificate({ corner = false }: { corner?: boolean }) {
  return (
    <div className={`ln-cert${corner ? " ln-cert--corner" : ""}`}>
      <Icon as={Award} size={20} />
      <span className="mk-section">인증서</span>
      <span className="mk-body">회의록 양식 만들기</span>
    </div>
  );
}

export const LEARN_ALT =
  "회의록 양식 만들기 과제의 완료 조건과 제출한 파일 옆에 과제 시작, 제출 완료, 전문가 검토 중, 인증서 발급 네 단계가 세로로 이어지고, 검토를 통과하면 발급될 인증서가 테두리로 보이는 예시 화면.";

export function LearnDetail({ theme }: { theme?: MockTheme }) {
  return (
    <DetailCanvas theme={theme} label={LEARN_ALT}>
      <MockNav items={NAV} current="과제" action={<Button kind="secondary">내 인증서</Button>} />
      <div className="ln-body" data-mk-stack>
        <div className="ln-task">
          <span className="ln-crumb mk-meta">
            과제
            <Icon as={ChevronRight} />
            문서 서식
          </span>
          <h3 className="mk-title">회의록 양식 만들기</h3>
          <p className="mk-body ln-sub">팀 회의에서 바로 쓸 수 있는 회의록 양식을 만들어 제출해요.</p>
          <div className="ln-block">
            <span className="mk-section">완료 조건</span>
            <ul className="ln-conds">
              {CONDITIONS.map((c) => (
                <li key={c} className="mk-body">
                  <span className="ln-cond-mark">
                    <Check size={12} strokeWidth={2} aria-hidden="true" />
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="ln-block">
            <span className="mk-section">제출한 파일</span>
            <div className="ln-file mk-card">
              <Icon as={FileText} size={20} />
              <span className="ln-file-text">
                <span className="mk-body ln-file-name">meeting-notes.pdf</span>
                <span className="mk-meta mk-num">6월 18일 제출</span>
              </span>
              <Button kind="quiet">파일 보기</Button>
            </div>
          </div>
        </div>
        <aside className="ln-side mk-panel">
          <span className="mk-section">진행 상태</span>
          <Steps />
          <hr className="mk-divider" />
          <Certificate />
          <p className="mk-meta">검토를 통과하면 발급됩니다.</p>
        </aside>
      </div>
    </DetailCanvas>
  );
}

export const LEARN_THUMB_ALT = "과제 시작부터 인증서 발급까지 네 단계 가운데 전문가 검토 중인 단계를 크게 보여 주는 예시 화면.";

export function LearnThumb({ theme }: { theme?: MockTheme }) {
  return (
    <ThumbCanvas theme={theme} label={LEARN_THUMB_ALT}>
      <MockNav items={NAV_THUMB} current="과제" action={<Button kind="secondary">내 인증서</Button>} />
      <div className="ln-thumb">
        <div className="ln-thumb-steps">
          <Steps />
        </div>
        <Certificate corner />
      </div>
    </ThumbCanvas>
  );
}

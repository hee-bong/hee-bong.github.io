/**
 * 프로젝트 2. 과제를 제출하고 인증받는 학습 플랫폼.
 * 강조할 한 지점: "전문가 검토 중" 단계 (연한 강조 면은 이 단계 하나뿐).
 * 점수, 순위, 완료율, "다시 제출" 버튼은 넣지 않습니다.
 */
import { Award, Check, ChevronRight, FileText } from "./icons";
import { Button, DetailCanvas, Icon, MockNav, type MockTheme, ThumbCanvas } from "./Mock";
import "./learn.css";
import { MOCK_TEXT, useMockText } from "./text";

const STEP_STATES = ["done", "done", "now", "todo"] as const;

function Steps() {
  const l = useMockText().learn;
  return (
    <ol className="ln-steps">
      {l.steps.map((s: { name: string; date?: string }, k) => (
        <li key={s.name} data-state={STEP_STATES[k]}>
          <span className="ln-mark" aria-hidden="true">
            {STEP_STATES[k] === "done" && <Check size={12} aria-hidden />}
          </span>
          <span className="ln-step-text">
            <span className="mk-body">{s.name}</span>
            {s.date && <span className="mk-meta mk-num">{s.date}</span>}
            {STEP_STATES[k] === "now" && <span className="ln-now">{l.now}</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}

function Certificate({ corner = false }: { corner?: boolean }) {
  const l = useMockText().learn;
  return (
    <div className={`ln-cert${corner ? " ln-cert--corner" : ""}`}>
      <Icon as={Award} size={20} />
      <span className="mk-section">{l.certificate}</span>
      <span className="mk-body">{l.course}</span>
    </div>
  );
}

export const LEARN_ALT = MOCK_TEXT.ko.learn.alt;

export function LearnDetail({ theme }: { theme?: MockTheme }) {
  const l = useMockText().learn;
  return (
    <DetailCanvas theme={theme} label={l.alt}>
      <MockNav items={l.nav} current={l.nav[0]} action={<Button kind="secondary">{l.myCerts}</Button>} />
      <div className="ln-body" data-mk-stack>
        <div className="ln-task">
          <span className="ln-crumb mk-meta">
            {l.crumb[0]}
            <Icon as={ChevronRight} />
            {l.crumb[1]}
          </span>
          <h3 className="mk-title">{l.course}</h3>
          <p className="mk-body ln-sub">{l.sub}</p>
          <div className="ln-block">
            <span className="mk-section">{l.conditionsTitle}</span>
            <ul className="ln-conds">
              {l.conditions.map((c) => (
                <li key={c} className="mk-body">
                  <span className="ln-cond-mark">
                    <Check size={12} aria-hidden />
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="ln-block">
            <span className="mk-section">{l.fileTitle}</span>
            <div className="ln-file mk-card">
              <Icon as={FileText} size={20} />
              <span className="ln-file-text">
                <span className="mk-body ln-file-name">report-sample.pdf</span>
                <span className="mk-meta mk-num">{l.fileDate}</span>
              </span>
              <Button kind="quiet">{l.viewFile}</Button>
            </div>
          </div>
        </div>
        <aside className="ln-side mk-panel">
          <span className="mk-section">{l.progress}</span>
          <Steps />
          <hr className="mk-divider" />
          <Certificate />
          <p className="mk-meta">{l.issuedNote}</p>
        </aside>
      </div>
    </DetailCanvas>
  );
}

export const LEARN_THUMB_ALT = MOCK_TEXT.ko.learn.thumbAlt;

export function LearnThumb({ theme }: { theme?: MockTheme }) {
  const l = useMockText().learn;
  return (
    <ThumbCanvas theme={theme} label={l.thumbAlt}>
      <MockNav items={l.nav} current={l.nav[0]} action={<Button kind="secondary">{l.myCerts}</Button>} />
      <div className="ln-thumb">
        <div className="ln-thumb-steps">
          <Steps />
        </div>
        <Certificate corner />
      </div>
    </ThumbCanvas>
  );
}

/**
 * 프로젝트 2. 서비스마다 다르던 계정을 이메일 하나로 통합.
 * 한눈에 전할 것: 쓰던 아이디가 이메일 계정 하나로 바뀐다.
 * 강조할 한 지점: "전환 후" 이메일 칸 (연한 강조 면은 이 칸 하나뿐).
 * 회사 이름, 로고, 실제 서비스 이름, 전환율 같은 수치는 넣지 않습니다.
 */
import { ArrowDown, ArrowRight, Check, Info, Mail, UserId } from "./icons";
import { Button, DetailCanvas, Icon, MockNav, type MockTheme, ThumbCanvas } from "./Mock";
import "./account.css";
import { MOCK_TEXT, useMockText } from "./text";

const BEFORE_VALUE = "sample01";
const AFTER_VALUE = "sample@example.com";
const STEP_STATES = ["done", "now", "todo"] as const;

function Steps() {
  const a = useMockText().account;
  return (
    <ol className="ac-steps" aria-label={a.stepsLabel}>
      {a.steps.map((name, k) => (
        <li key={name} data-state={STEP_STATES[k]} aria-current={STEP_STATES[k] === "now" ? "step" : undefined}>
          <span className="ac-mark mk-num" aria-hidden="true">
            {STEP_STATES[k] === "done" ? <Check size={12} aria-hidden /> : k + 1}
          </span>
          <span className="mk-body ac-step-name">{name}</span>
        </li>
      ))}
    </ol>
  );
}

/** 입력 칸 모양: 위에 이름표, 아래에 아이콘과 값이 든 칸. 강조 면은 "전환 후" 칸에만 씁니다. */
function IdBox({ kind, big = false }: { kind: "before" | "after"; big?: boolean }) {
  const a = useMockText().account;
  const d = kind === "before" ? { ...a.before, value: BEFORE_VALUE } : { ...a.after, value: AFTER_VALUE };
  return (
    <div className={`ac-field${big ? " ac-field--big" : ""}`} data-kind={kind}>
      <span className="ac-label">
        <span className="mk-body ac-label-name">{d.name}</span>
        <span className="mk-meta">{d.label}</span>
      </span>
      <span className={`ac-input${kind === "after" ? " mk-accent" : ""}`}>
        <Icon as={kind === "before" ? UserId : Mail} size={20} />
        <span className="ac-input-value mk-num">{d.value}</span>
        {kind === "after" && <Check size={16} aria-hidden />}
      </span>
    </div>
  );
}

export const ACCOUNT_ALT = MOCK_TEXT.ko.account.alt;

export function AccountDetail({ theme }: { theme?: MockTheme }) {
  const a = useMockText().account;
  return (
    <DetailCanvas theme={theme} label={a.alt}>
      <MockNav items={a.nav} current={a.nav[0]} />
      <div className="ac-body">
        <Steps />
        <h3 className="mk-title">{a.title}</h3>
        <div className="ac-compare" data-mk-stack>
          <IdBox kind="before" />
          <span className="ac-arrow" aria-hidden="true">
            <span className="ac-arrow-wide">
              <ArrowRight size={20} aria-hidden />
            </span>
            <span className="ac-arrow-narrow">
              <ArrowDown size={20} aria-hidden />
            </span>
          </span>
          <IdBox kind="after" />
        </div>
        <p className="ac-note mk-body">
          <Icon as={Info} />
          {a.note}
        </p>
        <div>
          <Button kind="primary">{a.button}</Button>
        </div>
      </div>
    </DetailCanvas>
  );
}

export const ACCOUNT_THUMB_ALT = MOCK_TEXT.ko.account.thumbAlt;

export function AccountThumb({ theme }: { theme?: MockTheme }) {
  const a = useMockText().account;
  return (
    <ThumbCanvas theme={theme} label={a.thumbAlt}>
      <div className="ac-thumb">
        <IdBox kind="before" big />
        <span className="ac-thumb-arrow" aria-hidden="true">
          <ArrowDown size={20} aria-hidden />
        </span>
        <IdBox kind="after" big />
      </div>
    </ThumbCanvas>
  );
}

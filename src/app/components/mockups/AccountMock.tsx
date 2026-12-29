/**
 * 프로젝트 2. 서비스마다 다르던 계정을 이메일 하나로 통합.
 * 한눈에 전할 것: 쓰던 아이디가 이메일 계정 하나로 바뀐다.
 * 강조할 한 지점: "전환 후" 이메일 칸 (연한 강조 면은 이 칸 하나뿐).
 * 회사 이름, 로고, 실제 서비스 이름, 전환율 같은 수치는 넣지 않습니다.
 */
import { ArrowDown, ArrowRight, Check, Info, Mail, UserId } from "./icons";
import { Button, DetailCanvas, Icon, MockNav, type MockTheme, ThumbCanvas } from "./Mock";
import "./account.css";

const NAV = ["내 계정", "고객 지원"];

const BEFORE = { label: "전환 전", name: "기존 아이디", value: "sample01" };
const AFTER = { label: "전환 후", name: "이메일 계정", value: "sample@example.com" };

type Step = { name: string; state: "done" | "now" | "todo" };
const STEPS: Step[] = [
  { name: "기존 로그인", state: "done" },
  { name: "인증과 전환", state: "now" },
  { name: "로그인 완료", state: "todo" },
];

function Steps() {
  return (
    <ol className="ac-steps" aria-label="전환 단계">
      {STEPS.map((s, k) => (
        <li key={s.name} data-state={s.state} aria-current={s.state === "now" ? "step" : undefined}>
          <span className="ac-mark mk-num" aria-hidden="true">
            {s.state === "done" ? <Check size={12} aria-hidden /> : k + 1}
          </span>
          <span className="mk-body ac-step-name">{s.name}</span>
        </li>
      ))}
    </ol>
  );
}

/** 입력 칸 모양: 위에 이름표, 아래에 아이콘과 값이 든 칸. 강조 면은 "전환 후" 칸에만 씁니다. */
function IdBox({ kind, big = false }: { kind: "before" | "after"; big?: boolean }) {
  const d = kind === "before" ? BEFORE : AFTER;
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

export const ACCOUNT_ALT =
  "이메일 계정으로 전환 페이지. 위쪽에 기존 로그인 완료, 인증과 전환 지금 단계, 로그인 완료 세 단계가 있고, 가운데에 전환 전 기존 아이디 sample01과 전환 후 이메일 계정 sample@example.com이 화살표를 사이에 두고 나란히 있으며, 아래에 전환 기간에는 기존 아이디로도 로그인할 수 있다는 안내와 이메일 계정으로 전환 버튼이 있는 예시 화면.";

export function AccountDetail({ theme }: { theme?: MockTheme }) {
  return (
    <DetailCanvas theme={theme} label={ACCOUNT_ALT}>
      <MockNav items={NAV} current="내 계정" />
      <div className="ac-body">
        <Steps />
        <h3 className="mk-title">이메일 계정으로 전환</h3>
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
          전환 기간에는 기존 아이디로도 로그인할 수 있습니다.
        </p>
        <div>
          <Button kind="primary">이메일 계정으로 전환</Button>
        </div>
      </div>
    </DetailCanvas>
  );
}

export const ACCOUNT_THUMB_ALT =
  "전환 전 기존 아이디 sample01 칸 아래로 화살표가 이어지고, 그 아래에 전환 후 이메일 계정 sample@example.com 칸이 크게 있는 예시 화면.";

export function AccountThumb({ theme }: { theme?: MockTheme }) {
  return (
    <ThumbCanvas theme={theme} label={ACCOUNT_THUMB_ALT}>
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

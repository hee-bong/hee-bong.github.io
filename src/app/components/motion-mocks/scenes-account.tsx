/** 계정과 운영 도구 분야의 움직이는 예시 화면 */
import { ArrowRight, Check, Info, Mail, Search } from "../mockups/icons";
import { ease, pressed, seg, typed } from "./Stage";
import { Btn, CheckLine, Fx, on, Pill, scene, Seg, Toggle, Win } from "./kit";

/* exp-2-1: 사용자 유형을 바꿀 때마다 전환 단계가 달라집니다. */
const TYPES = ["인증 완료", "국내, 인증 없음", "해외, 인증 없음"];
const FLOWS = [
  ["새 로그인", "기존 정보 이전", "완료"],
  ["전환 안내", "기존 로그인", "인증과 전환", "완료"],
  ["새 로그인", "인증과 전환", "다시 로그인", "완료"],
];
const UT = [0, 1700, 3400];
export const EXP_2_1 = scene(
  UT[2] + 500,
  "사용자 유형을 인증을 마친 사용자, 인증 정보가 없는 국내 사용자, 인증 정보가 없는 해외 사용자로 바꿀 때마다 이메일 계정 전환 단계가 달라지는 예시 화면.",
  ({ t }) => {
    const i = UT.filter((x) => t >= x).length - 1;
    const down = UT.findIndex((x) => x > 0 && pressed(t, x));
    return (
      <div className="mm-pad mm-center-col">
        <span className="mk-meta mm-mb4">사용자 유형</span>
        <div className="mm-mb">
          <Seg options={TYPES} sel={i} down={down} />
        </div>
        <ol className="mm-flow" key={i}>
          {FLOWS[i].map((s, k) => (
            <li key={s + k} className="mm-pop" style={{ animationDelay: `${k * 90}ms` }}>
              <span className={`mm-flow-step${k === FLOWS[i].length - 1 ? " mk-accent" : ""}`}>
                <span className="mk-meta mk-num">{k + 1}</span>
                <span className="mk-body">{s}</span>
              </span>
              {k < FLOWS[i].length - 1 && (
                <span className="mm-arrow">
                  <ArrowRight size={16} aria-hidden />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    );
  },
);

/* exp-2-2: 로그인 방식이 바뀐다는 안내가 메일, 팝업, 자주 묻는 질문 순서로 나타납니다. */
const N = [700, 1900, 3100];
export const EXP_2_2 = scene(
  N[2] + 400,
  "로그인 방식이 이메일로 바뀐다는 안내가 메일, 사이트 팝업, 자주 묻는 질문 순서로 차례로 나타나는 예시 화면.",
  ({ t }) => (
    <div className="mm-pad mm-notice-grid">
      <Fx show={on(t, N[0])} className="mm-box mm-col">
        <span className="mk-meta">1. 메일</span>
        <span className="mm-row-gap">
          <Mail size={16} aria-hidden />
          <span className="mk-body mm-strong">로그인 방식이 이메일로 바뀝니다</span>
        </span>
      </Fx>
      <Fx show={on(t, N[1])} className="mm-box mm-col">
        <span className="mk-meta">2. 팝업</span>
        <span className="mk-body mm-strong">이제 이메일로 로그인해요</span>
        <span>
          <Btn kind="primary">확인</Btn>
        </span>
      </Fx>
      <Fx show={on(t, N[2])} className="mm-box mm-col mk-accent">
        <span className="mk-meta">3. 자주 묻는 질문</span>
        <span className="mk-body mm-strong">로그인 방식이 바뀌나요?</span>
        <span className="mk-body">네, 이메일로 로그인합니다.</span>
      </Fx>
    </div>
  ),
);

/* exp-2-3: 국내를 고르면 이메일과 명의자 인증, 해외를 고르면 이메일과 휴대전화 인증이 나옵니다. */
const SG = 2200;
export const EXP_2_3 = scene(
  SG + 500,
  "회원가입 화면에서 국내를 고르면 이메일과 명의자 인증이, 해외로 바꾸면 이메일과 휴대전화 인증이 나오는 예시 화면.",
  ({ t }) => {
    const abroad = on(t, SG);
    return (
      <div className="mm-center">
        <div className="mk-card mm-login">
          <span className="mk-section">회원가입</span>
          <Seg options={["국내", "해외"]} sel={abroad ? 1 : 0} down={pressed(t, SG) ? 1 : -1} />
          <span className="mm-field-label">이메일</span>
          <span className="mm-field mk-num">sample@example.com</span>
          <span className="mm-field-label">인증</span>
          <span className="mm-field mk-accent mm-pop" key={abroad ? "p" : "n"}>
            <Check size={16} aria-hidden />
            &nbsp;{abroad ? "휴대전화 인증" : "명의자 인증"}
          </span>
        </div>
      </div>
    );
  },
);

/* exp-2-5: 뒤섞인 상품 항목이 다섯 단계로 정리됩니다. */
const LEVELS = ["프로그램", "모듈", "옵션", "제품", "상품"];
const MIXED = [
  { lv: 2, sx: 20, sy: 30 },
  { lv: 0, sx: 74, sy: 22 },
  { lv: 4, sx: 46, sy: 72 },
  { lv: 1, sx: 82, sy: 66 },
  { lv: 3, sx: 14, sy: 78 },
];
const SO = { start: 900, each: 160, travel: 900 };
const SO_DONE = SO.start + 4 * SO.each + SO.travel + 200;
export const EXP_2_5 = scene(
  SO_DONE,
  "뒤섞여 있던 프로그램 A, 모듈 A, 옵션 A, 제품 A, 상품 A가 프로그램, 모듈, 옵션, 제품, 상품의 다섯 단계 자리로 차례로 정리되는 예시 화면.",
  ({ t }) => {
    const lab = ease(seg(t, SO.start - 300, SO.start + 300));
    return (
      <div className="mm-merge">
        {LEVELS.map((l, i) => (
          <span key={l} className="mm-level" style={{ top: `${12 + i * 17}%`, opacity: lab }}>
            <span className="mk-meta mk-num">{i + 1}</span>
            <span className="mk-body mm-strong">{l}</span>
          </span>
        ))}
        {MIXED.map((x, k) => {
          const m = ease(seg(t, SO.start + k * SO.each, SO.start + k * SO.each + SO.travel));
          return (
            <span
              key={x.lv}
              className={`mm-item-chip mm-pill${x.lv === 4 && m === 1 ? " mk-accent" : ""}`}
              style={{
                left: `calc(${x.sx}% * ${1 - m} + 62% * ${m})`,
                top: `calc(${x.sy}% * ${1 - m} + ${12 + x.lv * 17}% * ${m})`,
              }}
            >
              {LEVELS[x.lv]} A
            </span>
          );
        })}
      </div>
    );
  },
);

/* exp-2-6: 할인율, 기간, 대상을 차례로 고르면 세 조건을 합친 프로모션 하나가 만들어집니다. */
const PR = [800, 1700, 2600, 3300];
export const EXP_2_6 = scene(
  PR[3] + 400,
  "할인율 20%, 기간 2주, 대상 신규 회원을 차례로 고르면 세 조건을 합친 프로모션 A가 만들어지는 예시 화면.",
  ({ t }) => (
    <div className="mm-pad mm-center-col">
      <div className="mm-promo">
        <span className="mm-field-label">할인율</span>
        <Seg options={["10%", "20%"]} sel={on(t, PR[0]) ? 1 : -1} down={pressed(t, PR[0]) ? 1 : -1} />
        <span className="mm-field-label">기간</span>
        <Seg options={["1주", "2주"]} sel={on(t, PR[1]) ? 1 : -1} down={pressed(t, PR[1]) ? 1 : -1} />
        <span className="mm-field-label">대상</span>
        <Seg options={["전체 회원", "신규 회원"]} sel={on(t, PR[2]) ? 1 : -1} down={pressed(t, PR[2]) ? 1 : -1} />
      </div>
      <Fx show={on(t, PR[3])} className="mm-box mk-accent mm-promo-out">
        <span className="mk-section">프로모션 A</span>
        <span className="mk-body">20% 할인, 2주, 신규 회원</span>
      </Fx>
    </div>
  ),
);

/* exp-2-7: 회원을 검색해 한 명으로 좁힌 뒤 비밀번호 재설정 메일을 보냅니다. */
const MEMBERS = [
  { n: "회원 A", e: "sample@example.com" },
  { n: "회원 B", e: "member-b@example.com" },
  { n: "회원 C", e: "member-c@example.com" },
  { n: "회원 D", e: "member-d@example.com" },
];
const SR = { type: 700, per: 220, send: 2900, sent: 3100 };
export const EXP_2_7 = scene(
  SR.sent + 400,
  "회원 목록에서 회원 A를 검색해 한 명으로 좁힌 뒤, 비밀번호 재설정 메일 보내기를 누르는 예시 화면.",
  ({ t }) => {
    const q = typed("회원 A", t, SR.type, SR.per);
    const full = q === "회원 A";
    const rows = full ? MEMBERS.slice(0, 1) : MEMBERS;
    return (
      <div className="mm-pad">
        <span className="mm-field mm-mb">
          <Search size={16} aria-hidden />
          &nbsp;{q || <span className="mm-sub">회원 검색</span>}
        </span>
        <ul className="mm-rows">
          {rows.map((m) => (
            <li key={m.n} className="mk-card mm-row">
              <span className="mk-body mm-row-title">{m.n}</span>
              <span className="mk-meta mk-num mm-hide-narrow">{m.e}</span>
            </li>
          ))}
        </ul>
        <Fx show={full} className="mm-row-gap mm-mt">
          <Btn accent down={pressed(t, SR.send)}>
            <Mail size={16} aria-hidden />
            비밀번호 재설정 메일 보내기
          </Btn>
        </Fx>
        <Fx show={on(t, SR.sent)} className="mm-mt">
          <span className="mk-body">sample@example.com으로 보냈어요.</span>
        </Fx>
      </div>
    );
  },
);

/* exp-2-8: 왼쪽 설정에서 배너를 켜면 오른쪽 사이트에 배너가 나타납니다. */
const BN = 1600;
export const EXP_2_8 = scene(
  BN + 600,
  "왼쪽 사이트 설정에서 배너를 켜면 오른쪽 사이트 화면 위쪽에 배너가 나타나는 예시 화면.",
  ({ t }) => (
    <div className="mm-pad mm-split">
      <div className="mm-box mm-col">
        <span className="mk-section">사이트 설정</span>
        <Toggle label="팝업" value={false} />
        <Toggle label="배너" value={on(t, BN)} />
        <span className="mm-hide-narrow">
          <Toggle label="약관 안내" value={false} />
        </span>
      </div>
      <Win>
        <Fx show={on(t, BN + 200)} className="mm-banner mk-accent">
          <span className="mk-body mm-strong">새 소식 배너</span>
        </Fx>
        <span className="mk-section">Sample</span>
        <span className="mk-body mm-sub">사이트 본문입니다.</span>
      </Win>
    </div>
  ),
);

/* exp-2-9: 내려받기를 누르면 세 단계를 거친 뒤 버튼이 열립니다. */
const DL = { press: 800, c: [1400, 2100, 2800], open: 3300 };
export const EXP_2_9 = scene(
  DL.open + 400,
  "회원 목록에서 내려받기를 누르면 접속 권한 확인, 내려받기 조건 확인, 접속 이력 기록을 차례로 거친 뒤 내려받기 버튼이 열리는 예시 화면.",
  ({ t }) => {
    const open = on(t, DL.open);
    return (
      <div className="mm-pad mm-center-col">
        <div className="mm-box mm-col mm-w-mid">
          <span className="mm-row-gap mm-between">
            <span className="mk-section">회원 목록</span>
            <Btn accent={open} off={!open && on(t, DL.press)} down={pressed(t, DL.press)}>
              내려받기
            </Btn>
          </span>
          <CheckLine done={on(t, DL.c[0])}>접속 권한 확인</CheckLine>
          <CheckLine done={on(t, DL.c[1])}>내려받기 조건 확인</CheckLine>
          <CheckLine done={on(t, DL.c[2])}>접속 이력 기록</CheckLine>
        </div>
      </div>
    );
  },
);

/* exp-2-10: 요청 유형을 고르면 질문이 나오고 담당자 A가 근거와 함께 정해집니다. 애매한 요청은 사람이 확인합니다. */
const RQ = { pick: 800, q: 1200, who: 2200, next: 3200, human: 3800 };
export const EXP_2_10 = scene(
  RQ.human + 400,
  "요청 유형으로 디자인 요청을 고르면 그에 맞는 질문이 나오고 담당자 A가 근거와 함께 자동으로 정해지며, 이어서 애매한 요청은 사람이 확인합니다로 넘어가는 예시 화면.",
  ({ t }) => (
    <div className="mm-pad mm-split">
      <div className="mm-box mm-col">
        <span className="mm-field-label">요청 유형</span>
        <Seg options={["디자인 요청", "기타"]} sel={on(t, RQ.pick) ? 0 : -1} down={pressed(t, RQ.pick) ? 0 : -1} />
        <Fx show={on(t, RQ.q)} className="mm-col mm-hide-narrow">
          <span className="mm-field-label">어떤 화면인가요?</span>
          <span className="mm-field mm-sub">화면 이름</span>
          <span className="mm-field-label">언제까지 필요한가요?</span>
          <span className="mm-field mm-sub">날짜</span>
        </Fx>
      </div>
      <div className="mm-col">
        <Fx show={on(t, RQ.who)} className="mm-box mk-accent mm-col">
          <span className="mk-meta">자동 배정</span>
          <span className="mk-section">담당자 A</span>
          <span className="mk-body">근거: 요청 유형이 디자인 요청</span>
        </Fx>
        <Fx show={on(t, RQ.next)} className="mm-box mm-col">
          <span className="mk-meta">다음 요청</span>
          <span className="mk-body">유형을 정하기 애매한 요청</span>
          <Fx show={on(t, RQ.human)} as="span" className="mm-row-gap">
            <Info size={16} aria-hidden />
            <span className="mk-body mm-strong">사람이 확인합니다</span>
          </Fx>
        </Fx>
      </div>
    </div>
  ),
);

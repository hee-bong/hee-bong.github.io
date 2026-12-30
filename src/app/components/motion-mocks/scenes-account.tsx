/** 계정과 운영 도구 분야의 움직이는 예시 화면 */
import { ArrowRight, Check, Info, Mail, Search } from "../mockups/icons";
import { ease, pressed, seg, typed } from "./Stage";
import { Btn, CheckLine, Fx, on, Pill, scene, Seg, Toggle, Win } from "./kit";

/* exp-2-1: 사용자 유형을 바꿀 때마다 전환 단계가 달라집니다. 단계는 상자와 화살표로 이은 흐름으로 보여 줍니다. */
const TYPES = ["인증 완료", "국내, 인증 없음", "해외, 인증 없음"];
const FLOWS = [
  ["새 로그인", "기존 정보 이전", "완료"],
  ["전환 안내", "기존 로그인", "인증과 전환", "완료"],
  ["새 로그인", "인증과 전환", "다시 로그인", "완료"],
];
const UT = [0, 1800, 3600];
export const EXP_2_1 = scene(
  UT[2] + 700,
  "사용자 유형을 인증을 마친 사용자, 인증 정보가 없는 국내 사용자, 인증 정보가 없는 해외 사용자로 바꿀 때마다 이메일 계정 전환 단계가 달라지는 예시 화면.",
  ({ t }) => {
    const i = UT.filter((x) => t >= x).length - 1;
    const moving = i > 0 ? ease(seg(t, UT[i], UT[i] + 320)) : 1;
    const pos = i > 0 ? i - 1 + moving : 0;
    const flow = FLOWS[i];
    return (
      <div className="mm-center">
        <div className="mm-lane-wrap">
          <div className="mm-hseg mm-hseg-3" role="presentation">
            <span className="mm-hseg-thumb" style={{ transform: `translateX(${pos * 100}%)` }} />
            {TYPES.map((l, n) => (
              <span key={l} className={`mm-hseg-item${n === i ? " is-on" : ""}`}>
                {l}
              </span>
            ))}
          </div>
          <div className="mm-lane">
            <span className="mm-lane-label">
              <span className="mm-hig-name">이메일 계정 전환</span>
              <span className="mm-hig-sub">{flow.length}단계</span>
            </span>
            <ol className="mm-lane-flow" key={i}>
              {flow.map((s, k) => {
                const last = k === flow.length - 1;
                return (
                  <li key={s + k} className="mm-rise" style={{ animationDelay: `${k * 110}ms` }}>
                    <span className={`mm-node${last ? " mk-accent" : ""}`}>
                      <span className="mm-node-title">{s}</span>
                      <span className="mm-node-chip mk-num">{k + 1}단계</span>
                    </span>
                    {!last && <span className="mm-lane-arrow" aria-hidden />}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    );
  },
);

/* exp-2-2: 로그인 방식이 바뀐다는 안내가 메일, 사이트 팝업, 자주 묻는 질문 화면에 차례로 나타납니다. */
const N = [500, 1700, 2900];
export const EXP_2_2 = scene(
  N[2] + 600,
  "로그인 방식이 이메일로 바뀐다는 안내가 메일, 사이트 팝업, 자주 묻는 질문 순서로 차례로 나타나는 예시 화면.",
  ({ t }) => (
    <div className="mm-pad mm-screens">
      <Fx show={on(t, N[0])} className="mm-screen">
        <span className="mm-screen-step">
          <span className="mm-node-chip mk-num">1</span>메일
        </span>
        <span className="mm-screen-body mk-card">
          <span className="mm-mail-from">
            <i className="mm-avatar" aria-hidden />
            <span className="mm-hig-sub">고객센터</span>
          </span>
          <span className="mm-hig-name">로그인 방식이 이메일로 바뀝니다</span>
          <i className="mm-sk-line" />
          <i className="mm-sk-line mm-sk-short" />
          <span className="mm-mini-btn">자세히 보기</span>
        </span>
      </Fx>
      <Fx show={on(t, N[1])} className="mm-screen">
        <span className="mm-screen-step">
          <span className="mm-node-chip mk-num">2</span>사이트 팝업
        </span>
        <span className="mm-screen-body mk-card mm-dimmed">
          <i className="mm-sk-band" />
          <i className="mm-sk-line" />
          <i className="mm-sk-line mm-sk-short" />
          <span className="mm-modal">
            <span className="mm-hig-name">이제 이메일로 로그인해요</span>
            <span className="mm-mini-btn is-primary">확인</span>
          </span>
        </span>
      </Fx>
      <Fx show={on(t, N[2])} className="mm-screen">
        <span className="mm-screen-step">
          <span className="mm-node-chip mk-num">3</span>자주 묻는 질문
        </span>
        <span className="mm-screen-body mk-card">
          <span className="mm-faq is-open">
            <span className="mm-hig-name">로그인 방식이 바뀌나요?</span>
            <span className="mm-hig-sub">네, 이메일로 로그인합니다.</span>
          </span>
          <span className="mm-faq">
            <i className="mm-sk-line" />
          </span>
          <span className="mm-faq">
            <i className="mm-sk-line mm-sk-short" />
          </span>
        </span>
      </Fx>
    </div>
  ),
);

/* exp-2-3: 국내를 고르면 이메일과 명의자 인증, 해외를 고르면 이메일과 휴대전화 인증이 나옵니다. */
const SG = 2200;
export const EXP_2_3 = scene(
  SG + 600,
  "회원가입 화면에서 국내를 고르면 이메일과 명의자 인증이, 해외로 바꾸면 이메일과 휴대전화 인증이 나오는 예시 화면.",
  ({ t }) => {
    const abroad = on(t, SG);
    const pos = ease(seg(t, SG, SG + 300));
    return (
      <div className="mm-center">
        <div className="mm-hig mm-signup mk-card">
          <div className="mm-hig-head">
            <span className="mm-hig-title">회원가입</span>
            <div className="mm-hseg mm-hseg-2" role="presentation">
              <span className="mm-hseg-thumb" style={{ transform: `translateX(${pos * 100}%)` }} />
              {["국내", "해외"].map((l, n) => (
                <span key={l} className={`mm-hseg-item${n === (abroad ? 1 : 0) ? " is-on" : ""}`}>
                  {l}
                </span>
              ))}
            </div>
          </div>
          <div className="mm-form-rows">
            <span className="mm-form-row">
              <span className="mm-form-label">이메일</span>
              <span className="mm-hig-input mk-num">sample@example.com</span>
            </span>
            <span className="mm-form-row">
              <span className="mm-form-label">인증</span>
              <span className="mm-hig-input mm-verify mk-accent mm-rise" key={abroad ? "p" : "n"}>
                <Check size={16} aria-hidden />
                {abroad ? "휴대전화 인증" : "명의자 인증"}
              </span>
            </span>
          </div>
          <span className="mm-hig-cta">가입하기</span>
        </div>
      </div>
    );
  },
);

/* exp-2-5: 기능끼리 얽혀 있던 상품이 판매 단위 두 묶음으로 정리됩니다. 내부 단계 이름은 쓰지 않습니다. */
const FEATS = [
  { n: "기능 A", x: 16, y: 30, to: 0, row: 0 },
  { n: "기능 B", x: 52, y: 22, to: 0, row: 1 },
  { n: "기능 C", x: 84, y: 40, to: 1, row: 0 },
  { n: "기능 D", x: 30, y: 72, to: 0, row: 2 },
  { n: "기능 E", x: 66, y: 64, to: 1, row: 1 },
  { n: "기능 F", x: 86, y: 82, to: 1, row: 2 },
];
const TANGLE = [
  [0, 2],
  [0, 4],
  [1, 3],
  [1, 5],
  [2, 3],
  [3, 4],
  [4, 5],
  [0, 5],
];
const SO = { boxes: 1400, start: 1600, each: 120, travel: 900 };
const SO_DONE = SO.start + 5 * SO.each + SO.travel + 200;
export const EXP_2_5 = scene(
  SO_DONE,
  "기능 A부터 기능 F까지 서로 선으로 얽혀 있던 상품 구성이, 판매 단위 A와 판매 단위 B 두 묶음 안으로 차례로 정리되는 예시 화면.",
  ({ t }) => {
    const box = ease(seg(t, SO.boxes, SO.boxes + 400));
    const untangle = ease(seg(t, SO.start, SO.start + 700));
    return (
      <div className="mm-merge">
        <svg className="mm-tangle" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden style={{ opacity: 1 - untangle }}>
          {TANGLE.map(([a, b]) => (
            <line key={`${a}-${b}`} x1={FEATS[a].x} y1={FEATS[a].y} x2={FEATS[b].x} y2={FEATS[b].y} />
          ))}
        </svg>
        {[0, 1].map((b) => (
          <div key={b} className="mm-unit" style={{ left: b ? "73%" : "27%", opacity: box, transform: `translate(-50%, -50%) scale(${0.96 + 0.04 * box})` }}>
            <span className="mm-unit-head">
              <span className="mm-hig-name">판매 단위 {b ? "B" : "A"}</span>
              <span className="mm-node-chip">기능 3개</span>
            </span>
          </div>
        ))}
        {FEATS.map((f, k) => {
          const m = ease(seg(t, SO.start + k * SO.each, SO.start + k * SO.each + SO.travel));
          const tx = f.to ? 73 : 27;
          const ty = 44 + f.row * 15;
          return (
            <span
              key={f.n}
              className={`mm-feat${m === 1 ? " is-placed" : ""}`}
              style={{
                left: `calc(${f.x}% + ${(tx - f.x) * m}%)`,
                top: `calc(${f.y}% + ${(ty - f.y) * m}%)`,
                width: `calc(76px + (min(38%, 190px) - 104px) * ${m})`,
              }}
            >
              {f.n}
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

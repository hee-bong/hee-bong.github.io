/** 마케팅 분야의 움직이는 예시 화면 */
import { ArrowRight, Check, Mail, X } from "../mockups/icons";
import { ease, pressed, seg, typed } from "./Stage";
import { Btn, Bubble, Fx, on, Pill, Sample, scene, Seg } from "./kit";

/* exp-5-1: 지역과 관심 제품을 고르면 받을 사람이 좁혀지고 메일이 발송됩니다. */
const SEGT = { region: 900, product: 1800, send: 2900, sent: 3100 };
export const EXP_5_1 = scene(
  SEGT.sent + 500,
  "지역 A와 관심 제품 A를 차례로 고르면 받을 사람 막대가 좁혀지고, 발송을 누르면 메일이 발송되는 예시 화면. 막대 길이는 예시입니다.",
  ({ t }) => {
    const w = on(t, SEGT.product) ? 0.3 : on(t, SEGT.region) ? 0.6 : 1;
    return (
      <div className="mm-pad mm-center-col">
        <div className="mm-box mm-col mm-w-wide">
          <span className="mm-promo">
            <span className="mm-field-label">지역</span>
            <Seg options={["전체", "지역 A"]} sel={on(t, SEGT.region) ? 1 : 0} down={pressed(t, SEGT.region) ? 1 : -1} />
            <span className="mm-field-label">관심 제품</span>
            <Seg options={["전체", "제품 A"]} sel={on(t, SEGT.product) ? 1 : 0} down={pressed(t, SEGT.product) ? 1 : -1} />
          </span>
          <span className="mm-row-gap mm-between mm-mt">
            <span className="mk-body">받을 사람</span>
            <Sample>막대는 예시</Sample>
          </span>
          <span className="mm-bar-track">
            <span className="mm-bar-fill" style={{ transform: `scaleX(${w})` }} />
          </span>
          <span className="mm-row-gap mm-mt">
            <Btn accent down={pressed(t, SEGT.send)}>
              <Mail size={16} aria-hidden />
              {on(t, SEGT.sent) ? "발송했어요" : "발송"}
            </Btn>
          </span>
        </div>
      </div>
    );
  },
);

/* exp-5-2: 두 원에서 겹치는 부분이 따로 떨어져 세 묶음이 됩니다. */
const VN = { split: 1200, end: 2400 };
export const EXP_5_2 = scene(
  VN.end + 400,
  "뉴스레터 대상과 콘텐츠 메일 대상을 나타내는 두 원이 겹쳐 있다가, 겹치는 부분이 따로 떨어져 나와 세 묶음이 되는 예시 화면.",
  ({ t }) => {
    const m = ease(seg(t, VN.split, VN.end));
    return (
      <div className="mm-merge">
        <span className="mm-circle" style={{ left: `calc(50% - ${60 + 22 * m}px)` }}>
          <span className="mk-body mm-strong">뉴스레터</span>
        </span>
        <span className="mm-circle" style={{ left: `calc(50% + ${60 + 22 * m}px)` }}>
          <span className="mk-body mm-strong">콘텐츠 메일</span>
        </span>
        <span
          className="mm-lens mk-accent"
          style={{ transform: `translate(-50%, calc(-50% + ${105 * m}px)) scale(${1 - 0.15 * m})` }}
        >
          <Fx show={m > 0.4} as="span" className="mk-meta mm-strong">
            겹치는 사람
          </Fx>
        </span>
      </div>
    );
  },
);

/* exp-5-3: 일부에게 A와 B를 나누어 보내고, 차이가 뚜렷하지 않으면 미리 정한 버전을 나머지에게 보냅니다. */
const AB = { split: 800, result: 2000, rest: 3000 };
export const EXP_5_3 = scene(
  AB.rest + 500,
  "받는 사람 일부에게 메일 A와 메일 B를 나누어 보내고, 차이가 뚜렷하지 않자 미리 정한 버전을 나머지에게 보내는 예시 화면.",
  ({ t }) => (
    <div className="mm-pad mm-center-col">
      <div className="mm-ab">
        <span className="mm-box mm-ab-src">
          <span className="mk-body mm-strong">일부</span>
        </span>
        <Fx show={on(t, AB.split)} className="mm-ab-pair">
          <span className="mm-box mm-row-gap">
            <Mail size={16} aria-hidden />
            <span className="mk-body">메일 A</span>
          </span>
          <span className="mm-box mm-row-gap">
            <Mail size={16} aria-hidden />
            <span className="mk-body">메일 B</span>
          </span>
        </Fx>
        <Fx show={on(t, AB.result)} className="mm-row-gap">
          <Pill>차이가 뚜렷하지 않음</Pill>
        </Fx>
        <Fx show={on(t, AB.rest)} className="mm-row-gap">
          <span className="mm-box mm-row-gap mk-accent">
            <Mail size={16} aria-hidden />
            <span className="mk-body mm-strong">미리 정한 버전</span>
          </span>
          <span className="mm-arrow">
            <ArrowRight size={16} aria-hidden />
          </span>
          <span className="mm-box">
            <span className="mk-body">나머지</span>
          </span>
        </Fx>
      </div>
    </div>
  ),
);

/* exp-5-4: 체험판 시작, 사용, 멈춤에 따라 다른 메일이 갑니다. */
const TM = [700, 1800, 2900];
const TRIAL = [
  { s: "체험판 시작", m: "온보딩 메일" },
  { s: "쓰는 동안", m: "활성화 메일" },
  { s: "사용을 멈춤", m: "재활성화 메일" },
];
export const EXP_5_4 = scene(
  TM[2] + 500,
  "체험판을 시작하면 온보딩 메일, 쓰는 동안에는 활성화 메일, 사용을 멈추면 재활성화 메일이 차례로 가는 예시 화면.",
  ({ t }) => (
    <div className="mm-pad mm-center-col">
      <div className="mm-col mm-w-wide">
        {TRIAL.map((x, i) => (
          <Fx key={x.s} show={on(t, TM[i])} className="mm-trial-row">
            <span className="mm-box">
              <span className="mk-body mm-strong">{x.s}</span>
            </span>
            <span className="mm-arrow">
              <ArrowRight size={16} aria-hidden />
            </span>
            <span className={`mm-box mm-row-gap${i === 2 ? " mk-accent" : ""}`}>
              <Mail size={16} aria-hidden />
              <span className="mk-body">{x.m}</span>
            </span>
          </Fx>
        ))}
      </div>
    </div>
  ),
);

/* exp-5-5: 공유 폼에서는 추적 코드가 실행되지 않고, 공통 폼 페이지로 주소를 바꾸면 실행됩니다. */
const TK = { first: 800, fail: 1500, change: 2400, ok: 3100 };
export const EXP_5_5 = scene(
  TK.ok + 500,
  "광고에서 공유 폼으로 이어질 때는 추적 코드가 실행되지 않고, 주소를 공통 폼 페이지로 바꾸면 추적 코드가 실행되는 예시 화면.",
  ({ t }) => {
    const changed = on(t, TK.change);
    return (
      <div className="mm-pad mm-center-col">
        <div className="mm-track-flow">
          <span className="mm-box">
            <span className="mk-body mm-strong">광고</span>
          </span>
          <span className="mm-arrow">
            <ArrowRight size={16} aria-hidden />
          </span>
          <span className={`mm-box mm-pop${changed ? " mk-accent" : ""}`} key={changed ? "c" : "s"}>
            <span className="mk-body mm-strong">{changed ? "공통 폼 페이지" : "공유 폼"}</span>
          </span>
          <span className="mm-arrow">
            <ArrowRight size={16} aria-hidden />
          </span>
          <span className="mm-box mm-col mm-gap2">
            <span className="mk-meta">추적 코드</span>
            {changed ? (
              <Fx show={on(t, TK.ok)} as="span" className="mm-row-gap">
                <Check size={16} aria-hidden />
                <span className="mk-body mm-strong">실행됨</span>
              </Fx>
            ) : (
              <Fx show={on(t, TK.fail)} as="span" className="mm-row-gap">
                <X size={16} aria-hidden />
                <span className="mk-body mm-strong">실행되지 않음</span>
              </Fx>
            )}
          </span>
        </div>
      </div>
    );
  },
);

/* exp-5-6: 프랑스어 키워드마다 노출 위치를 확인하고 입찰가를 올리거나 내립니다. */
const KW = [
  { k: "coque", pos: "아래쪽", from: "€0.60", to: "€0.70", up: true },
  { k: "étui", pos: "위쪽", from: "€0.80", to: "€0.75", up: false },
  { k: "chargeur", pos: "아래쪽", from: "€0.50", to: "€0.55", up: true },
];
const KT = [800, 1800, 2800];
export const EXP_5_6 = scene(
  KT[2] + 800,
  "프랑스어 키워드 coque, étui, chargeur마다 노출 위치를 확인하고 입찰가를 올리거나 내리는 예시 화면. 금액은 예시입니다.",
  ({ t }) => {
    const cur = KT.filter((x) => t >= x).length - 1;
    return (
      <div className="mm-pad mm-center-col">
        <div className="mm-box mm-kw mm-w-wide">
          <span className="mk-meta">키워드</span>
          <span className="mk-meta">노출 위치</span>
          <span className="mk-meta">입찰가 (예시)</span>
          {KW.map((r, i) => {
            const checked = i <= cur;
            const adjusted = t >= KT[i] + 500;
            return (
              <div key={r.k} className={`mm-kw-row${i === cur ? " is-cur" : ""}`}>
                <span className="mk-body mm-strong">{r.k}</span>
                <span className="mk-body">{checked ? r.pos : "확인 전"}</span>
                <span className="mk-body mk-num mm-row-gap">
                  {adjusted ? (
                    <span className="mm-pop">
                      {r.to} {r.up ? "올림" : "내림"}
                    </span>
                  ) : (
                    r.from
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  },
);

/* exp-5-7: 프랑스어 상품 정보, 재고, 프로모션이 차례로 채워집니다. */
const PF = { name: 600, stock: 1900, promo: 2900 };
export const EXP_5_7 = scene(
  PF.promo + 900,
  "상품 A 화면에 프랑스어 상품 정보, 재고, 프로모션이 차례로 채워지는 예시 화면. 숫자는 예시입니다.",
  ({ t }) => (
    <div className="mm-center">
      <div className="mk-card mm-login">
        <span className="mk-section">상품 A</span>
        <span className="mm-field-label">상품 정보</span>
        <span className="mm-field">{typed("Coque de protection A", t, PF.name, 55) || <span className="mm-sub">비어 있음</span>}</span>
        <span className="mm-field-label">재고 (예시)</span>
        <span className="mm-field mk-num">{typed("120", t, PF.stock, 150) || <span className="mm-sub">비어 있음</span>}</span>
        <span className="mm-field-label">프로모션</span>
        <span className={`mm-field${on(t, PF.promo + 500) ? " mk-accent" : ""}`}>
          {typed("Promo de printemps", t, PF.promo, 50) || <span className="mm-sub">비어 있음</span>}
        </span>
      </div>
    </div>
  ),
);

/* exp-5-8: 인플루언서와 프랑스어로 협업 메시지를 주고받습니다. */
const CH8 = [600, 1800, 3000];
export const EXP_5_8 = scene(
  CH8[2] + 500,
  "인플루언서 A와 프랑스어로 협업 제안 메시지를 주고받는 예시 화면.",
  ({ t }) => (
    <div className="mm-pad mm-chat">
      <Bubble show={on(t, CH8[0])} me who="브랜드">
        Bonjour ! Seriez-vous intéressé(e) par une collaboration ?
      </Bubble>
      <Bubble show={on(t, CH8[1])} who="인플루언서 A">
        Avec plaisir ! Pouvez-vous m'en dire plus ?
      </Bubble>
      <Bubble show={on(t, CH8[2])} me who="브랜드" accent>
        Bien sûr, je vous envoie les détails.
      </Bubble>
    </div>
  ),
);

/* exp-5-9: 신제품 게시물에 달린 프랑스어 댓글에 브랜드 계정이 답글을 남깁니다. */
const CM = { comment: 700, type: 1700, per: 45 };
const REPLY = "Merci ! Plus d'infos très bientôt.";
export const EXP_5_9 = scene(
  CM.type + REPLY.length * CM.per + 300,
  "신제품 게시물에 사용자 A가 남긴 프랑스어 댓글에 브랜드 계정이 프랑스어 답글을 남기는 예시 화면.",
  ({ t }) => {
    const r = typed(REPLY, t, CM.type, CM.per);
    return (
      <div className="mm-pad mm-post-wrap">
        <div className="mm-box mm-post">
          <span className="mm-post-img" />
          <span className="mk-body mm-strong">Nouveau produit A</span>
        </div>
        <div className="mm-col">
          <Fx show={on(t, CM.comment)} className="mm-comment">
            <span className="mk-meta">utilisateur A</span>
            <span className="mk-body">Il sera disponible en France ?</span>
          </Fx>
          <Fx show={r.length > 0} className="mm-comment mm-reply mk-accent">
            <span className="mk-meta">브랜드 계정</span>
            <span className="mk-body">{r}</span>
          </Fx>
        </div>
      </div>
    );
  },
);


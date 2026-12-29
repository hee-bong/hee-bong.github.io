import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ACCOUNT_ALT,
  ACCOUNT_THUMB_ALT,
  AccountDetail,
  AccountThumb,
  LEARN_ALT,
  LEARN_THUMB_ALT,
  LearnDetail,
  LearnThumb,
  SITE_ALT,
  SITE_THUMB_ALT,
  SiteDetail,
  SiteThumb,
  WEBINAR_ALT,
  WEBINAR_THUMB_ALT,
  WebinarDetail,
  WebinarThumb,
} from "../app/components/mockups";
import "./preview.css";

type T = "light" | "dark";

const PROJECTS = [
  { n: 1, name: "흩어진 해외 사이트 통합", Thumb: SiteThumb, Detail: SiteDetail, alt: SITE_ALT, thumbAlt: SITE_THUMB_ALT },
  { n: 2, name: "서비스마다 다르던 계정을 이메일 하나로 통합", Thumb: AccountThumb, Detail: AccountDetail, alt: ACCOUNT_ALT, thumbAlt: ACCOUNT_THUMB_ALT },
  { n: 3, name: "과제를 제출하고 인증받는 학습 플랫폼", Thumb: LearnThumb, Detail: LearnDetail, alt: LEARN_ALT, thumbAlt: LEARN_THUMB_ALT },
  { n: 4, name: "웨비나 콘텐츠 플랫폼 개편", Thumb: WebinarThumb, Detail: WebinarDetail, alt: WEBINAR_ALT, thumbAlt: WEBINAR_THUMB_ALT },
];

function App() {
  const [theme, setTheme] = useState<T>("light");
  const [zoom, setZoom] = useState<1 | 2>(1);
  return (
    <main className={`pv pv--${theme}`}>
      <header className="pv-head">
        <h1>대표 프로젝트 예시 화면</h1>
        <div className="pv-controls">
          <div className="pv-toggle" role="group" aria-label="화면 모드">
            {(["light", "dark"] as const).map((t) => (
              <button key={t} type="button" aria-pressed={theme === t} onClick={() => setTheme(t)}>
                {t === "light" ? "라이트" : "다크"}
              </button>
            ))}
          </div>
          <div className="pv-toggle" role="group" aria-label="확대">
            {([1, 2] as const).map((z) => (
              <button key={z} type="button" aria-pressed={zoom === z} onClick={() => setZoom(z)}>
                {z}배
              </button>
            ))}
          </div>
        </div>
      </header>
      <p className="pv-note">
        썸네일 480x320 네 장, 상세 화면 960x600 네 장이에요. 위 버튼으로 라이트와 다크, 실제 크기와 2배 확대를 바꿀 수 있어요. 맨 아래에는 폭 358px
        모바일 배치가 있어요.
      </p>

      <h2>썸네일</h2>
      <div className="pv-thumbs" style={{ zoom }}>
        {PROJECTS.map(({ n, name, Thumb }) => (
          <section key={n} className="pv-item">
            <p className="pv-label">
              {n}. {name}
            </p>
            <Thumb theme={theme} />
          </section>
        ))}
      </div>

      <h2>상세 화면</h2>
      <div className="pv-details" style={{ zoom }}>
        {PROJECTS.map(({ n, name, Detail }) => (
          <section key={n} className="pv-item">
            <p className="pv-label">
              {n}. {name}
            </p>
            <div className="pv-scroll">
              <Detail theme={theme} />
            </div>
          </section>
        ))}
      </div>

      <h2>모바일 358px</h2>
      <div className="pv-mobiles">
        {PROJECTS.map(({ n, name, Detail }) => (
          <section key={n} className="pv-item pv-mobile">
            <p className="pv-label">
              {n}. {name}
            </p>
            <Detail theme={theme} />
          </section>
        ))}
      </div>

      <h2>대체 텍스트</h2>
      <ol className="pv-alts">
        {PROJECTS.map(({ n, name, alt, thumbAlt }) => (
          <li key={n}>
            <strong>
              {n}. {name}
            </strong>
            <span>상세 화면: {alt}</span>
            <span>썸네일: {thumbAlt}</span>
          </li>
        ))}
      </ol>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

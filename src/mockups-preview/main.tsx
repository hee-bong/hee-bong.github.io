import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { FileText, Plus } from "lucide-react";
import {
  Button,
  CheckItem,
  Chip,
  DetailCanvas,
  Icon,
  ListRow,
  MockNav,
  type MockTheme,
  SearchField,
  Select,
  Status,
  Tag,
  ThumbCanvas,
} from "../app/components/mockups/Mock";
import "./preview.css";

const NAV = ["문서 서식", "활용 사례", "자료", "지원"];

function Specimen() {
  return (
    <>
      <MockNav items={NAV} current="자료" action={<Button kind="primary">시작하기</Button>} />
      <div className="pv-sheet">
        <div className="pv-col">
          <p className="mk-meta">글자</p>
          <p className="mk-title">화면 제목 24px</p>
          <p className="mk-section">구역 제목 16px</p>
          <p className="mk-body">본문 14px. 문서 작성 도구의 예시 문장입니다.</p>
          <p className="mk-meta">보조 정보 12px</p>
          <p className="mk-meta" style={{ marginTop: 16 }}>버튼</p>
          <div className="pv-line">
            <Button kind="primary">저장</Button>
            <Button kind="secondary" icon={Plus}>새 문서</Button>
            <Button kind="quiet">자세히 보기</Button>
          </div>
          <p className="mk-meta" style={{ marginTop: 16 }}>칩: 기본, 선택됨, 강조 지점</p>
          <div className="pv-line">
            <Chip>전체</Chip>
            <Chip selected>선택됨</Chip>
            <Chip selected accent>강조 지점</Chip>
          </div>
        </div>
        <div className="pv-col">
          <p className="mk-meta">입력 칸, 필터</p>
          <SearchField placeholder="문서 서식 검색" />
          <div className="pv-line">
            <Select label="분야" value="전체" />
            <Select label="유형" value="서식" active />
          </div>
          <ul>
            <CheckItem checked>문서 기초</CheckItem>
            <CheckItem>표와 차트</CheckItem>
          </ul>
          <p className="mk-meta">태그, 상태</p>
          <div className="pv-line">
            <Tag>입문</Tag>
            <Status kind="live">진행 중</Status>
            <Status kind="upcoming">예정</Status>
            <Status kind="ended">종료</Status>
          </div>
          <p className="mk-meta">목록 행: 기본, 선택됨</p>
          <ul className="mk-rows">
            <ListRow lead="04" leadSub="목" title="예시 행 제목 A" meta="지역 A" end={<Status kind="ended">종료</Status>} />
            <ListRow selected lead="18" leadSub="목" title="예시 행 제목 B" meta="지역 B" end={<Status kind="upcoming">예정</Status>} />
          </ul>
          <div className="pv-line">
            <Icon as={FileText} />
            <span className="mk-body">아이콘 16px</span>
            <Icon as={FileText} size={20} />
            <span className="mk-body">20px</span>
          </div>
        </div>
      </div>
    </>
  );
}

function App() {
  const [theme, setTheme] = useState<Exclude<MockTheme, "system">>("light");
  return (
    <main className={`pv pv--${theme}`}>
      <header className="pv-head">
        <h1>대표 프로젝트 예시 화면</h1>
        <div className="pv-toggle" role="group" aria-label="화면 모드">
          {(["light", "dark"] as const).map((t) => (
            <button key={t} type="button" aria-pressed={theme === t} onClick={() => setTheme(t)}>
              {t === "light" ? "라이트" : "다크"}
            </button>
          ))}
        </div>
      </header>
      <p className="pv-note">
        지금은 네 장이 함께 쓸 창, 글자, 버튼, 칩, 입력 칸, 목록 행만 있어요. 프로젝트 화면은 참고 이미지를 받은 뒤에 그려요.
      </p>
      <h2>공통 부품: 상세 화면 960x600</h2>
      <div className="pv-scroll">
        <DetailCanvas theme={theme} label="공통 부품을 모아 둔 예시 화면">
          <Specimen />
        </DetailCanvas>
      </div>
      <h2>공통 부품: 썸네일 480x320</h2>
      <div className="pv-scroll">
        <ThumbCanvas theme={theme} label="썸네일 창 틀 예시">
          <MockNav items={NAV} current="자료" action={<Button kind="primary">시작하기</Button>} />
          <div style={{ padding: 24, display: "flex", gap: 8 }}>
            <Chip selected accent>강조 지점</Chip>
            <Chip>기본</Chip>
          </div>
        </ThumbCanvas>
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

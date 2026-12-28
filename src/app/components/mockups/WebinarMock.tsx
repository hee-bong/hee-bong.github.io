/**
 * 프로젝트 3. 웨비나 콘텐츠 플랫폼 개편.
 * 강조할 한 지점: 선택한 조건 칩 2개가 놓인 줄 (연한 강조 면은 이 두 칩뿐).
 * 카드의 난이도와 태그는 선택한 조건(교량, 입문)과 맞춥니다. 조회 수, 별점, 순위는 넣지 않습니다.
 */
import { ChevronDown, Clock, Play, X } from "./icons";
import {
  Button,
  CheckItem,
  DetailCanvas,
  Icon,
  MockNav,
  type MockTheme,
  Tag,
  ThumbCanvas,
} from "./Mock";
import "./webinar.css";

const NAV = ["웨비나", "제품", "활용 사례", "지원"];
const NAV_THUMB = ["웨비나", "제품", "지원"];

type Video = { title: string; speaker: string; minutes: number; series?: string };
const VIDEOS: Video[] = [
  { title: "교량 모델링 시작하기", speaker: "연사 A", minutes: 24, series: "교량" },
  { title: "교량에 작용하는 하중", speaker: "연사 B", minutes: 31, series: "교량" },
  { title: "교량 해석 결과 읽기", speaker: "연사 C", minutes: 18, series: "교량" },
];
const SIMILAR: Video[] = [
  { title: "교량 설계 순서 이해하기", speaker: "연사 A", minutes: 22 },
  { title: "교량 모델 점검하기", speaker: "연사 D", minutes: 15 },
];

function Chips() {
  return (
    <div className="wb-chips">
      {["교량", "입문"].map((c) => (
        <span key={c} className="mk-chip mk-chip--accent" aria-pressed="true">
          {c}
          <X size={16} aria-label={`${c} 조건 빼기`} />
        </span>
      ))}
    </div>
  );
}

function VideoCard({ v, poster }: { v: Video; poster: number }) {
  return (
    <li className="mk-card wb-card">
      {/* 표지에는 글자 없이 재생 표시만 둡니다. 제목이 카드에서 가장 눈에 띄게 하려는 것입니다. */}
      <div className="mk-poster wb-poster" style={{ height: poster }}>
        <span className="wb-poster-play">
          <Icon as={Play} size={20} />
        </span>
      </div>
      <span className="mk-body wb-card-title">{v.title}</span>
      <span className="wb-card-meta mk-meta">
        <span>{v.speaker}</span>
        <span className="wb-len mk-num">
          <Icon as={Clock} />
          {v.minutes}분
        </span>
      </span>
      <span className="wb-tags">
        <Tag>입문</Tag>
        <Tag>교량</Tag>
      </span>
    </li>
  );
}

function FilterGroup({ name, items, open }: { name: string; items?: { label: string; on?: boolean }[]; open: boolean }) {
  return (
    <div className="wb-group">
      <span className="wb-group-head">
        <span className="mk-section">{name}</span>
        {open ? null : <span className="mk-meta">전체</span>}
        <Icon as={ChevronDown} />
      </span>
      {open && items && (
        <ul>
          {items.map((i) => (
            <CheckItem key={i.label} checked={i.on}>
              {i.label}
            </CheckItem>
          ))}
        </ul>
      )}
    </div>
  );
}

export const WEBINAR_ALT =
  "분야, 제품, 지역, 난이도 필터에서 교량과 입문을 고르면 조건에 맞는 영상 3개가 나오고, 아래에 비슷한 주제의 영상 2개가 이어지는 예시 화면.";

export function WebinarDetail({ theme }: { theme?: MockTheme }) {
  return (
    <DetailCanvas theme={theme} label={WEBINAR_ALT}>
      <MockNav items={NAV} current="웨비나" action={<Button kind="primary">시작하기</Button>} />
      <div className="wb-body">
        <div className="wb-intro">
          <h3 className="mk-title">원하는 시간에 다시 보는 웨비나</h3>
          <p className="mk-body wb-sub">구조 설계를 주제별로 배우는 다시보기 영상을 모았습니다.</p>
        </div>
        <div className="wb-main" data-mk-stack>
          <div className="wb-filters" data-mk-hide-narrow>
            <FilterGroup
              name="분야"
              open
              items={[{ label: "교량", on: true }, { label: "건축" }]}
            />
            <FilterGroup name="제품" open={false} />
            <FilterGroup name="지역" open={false} />
            <FilterGroup name="난이도" open items={[{ label: "입문", on: true }, { label: "중급" }]} />
          </div>
          <div className="wb-results">
            <div className="wb-result-head">
              <Chips />
              <span className="mk-meta mk-num">영상 3개</span>
              <span className="mk-link mk-body wb-reset">초기화</span>
            </div>
            <ul className="wb-cards" data-mk-stack>
              {VIDEOS.map((v) => (
                <VideoCard key={v.title} v={v} poster={48} />
              ))}
            </ul>
            <div className="wb-similar">
              <span className="mk-section">비슷한 주제</span>
              <ul className="wb-similar-list" data-mk-stack>
                {SIMILAR.map((v) => (
                  <li key={v.title} className="mk-card wb-similar-row">
                    <span className="wb-play">
                      <Icon as={Play} />
                    </span>
                    <span className="mk-body wb-similar-title">{v.title}</span>
                    <span className="mk-meta mk-num">
                      {v.speaker}, {v.minutes}분
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </DetailCanvas>
  );
}

export const WEBINAR_THUMB_ALT = "교량과 입문 두 조건을 고르자 그에 맞는 영상 카드 두 개가 보이는 예시 화면.";

export function WebinarThumb({ theme }: { theme?: MockTheme }) {
  return (
    <ThumbCanvas theme={theme} label={WEBINAR_THUMB_ALT}>
      <MockNav items={NAV_THUMB} current="웨비나" action={<Button kind="primary">시작하기</Button>} />
      <div className="wb-thumb">
        <Chips />
        <ul className="wb-cards wb-cards--thumb">
          {VIDEOS.slice(0, 2).map((v) => (
            <VideoCard key={v.title} v={v} poster={40} />
          ))}
        </ul>
      </div>
    </ThumbCanvas>
  );
}

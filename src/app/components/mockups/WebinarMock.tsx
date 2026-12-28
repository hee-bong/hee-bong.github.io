/**
 * 프로젝트 3. 웨비나 콘텐츠 플랫폼 개편.
 * 강조할 한 지점: 선택한 조건 칩 2개가 놓인 줄 (라벤더 면은 이 두 칩뿐).
 * 카드의 난이도와 태그는 선택한 조건(문서 기초, 입문)과 맞춥니다. 조회 수, 별점, 순위는 넣지 않습니다.
 */
import { ChevronDown, Clock, Play, X } from "lucide-react";
import {
  Button,
  CheckItem,
  DetailCanvas,
  Icon,
  MockNav,
  type MockTheme,
  Poster,
  Tag,
  ThumbCanvas,
} from "./Mock";
import "./webinar.css";

const NAV = ["웨비나", "서식", "활용 사례", "지원"];
const NAV_THUMB = ["웨비나", "서식", "지원"];

type Video = { title: string; speaker: string; minutes: number; series?: string };
const VIDEOS: Video[] = [
  { title: "새 문서 서식 처음 만들기", speaker: "연사 A", minutes: 24, series: "기초 1강" },
  { title: "표 넣고 다듬는 기본기", speaker: "연사 B", minutes: 31, series: "기초 2강" },
  { title: "목차 자동으로 만들기", speaker: "연사 C", minutes: 18, series: "기초 3강" },
];
const SIMILAR: Video[] = [
  { title: "회의록 서식 꾸미기", speaker: "연사 A", minutes: 22 },
  { title: "문서 공유 설정하기", speaker: "연사 D", minutes: 15 },
];

function Chips() {
  return (
    <div className="wb-chips">
      {["문서 기초", "입문"].map((c) => (
        <span key={c} className="mk-chip mk-chip--accent" aria-pressed="true">
          {c}
          <X size={16} strokeWidth={1.5} absoluteStrokeWidth aria-label={`${c} 조건 빼기`} />
        </span>
      ))}
    </div>
  );
}

function VideoCard({ v, poster }: { v: Video; poster: number }) {
  return (
    <li className="mk-card wb-card">
      <Poster title={v.series ?? ""} height={poster} />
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
        <Tag>문서 기초</Tag>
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
  "분야, 제품, 지역, 난이도 필터에서 문서 기초와 입문을 고르면 조건에 맞는 영상 3개가 나오고, 아래에 비슷한 주제의 영상 2개가 이어지는 예시 화면.";

export function WebinarDetail({ theme }: { theme?: MockTheme }) {
  return (
    <DetailCanvas theme={theme} label={WEBINAR_ALT}>
      <MockNav items={NAV} current="웨비나" action={<Button kind="primary">시작하기</Button>} />
      <div className="wb-body">
        <div className="wb-intro">
          <h3 className="mk-title">원하는 시간에 다시 보는 웨비나</h3>
          <p className="mk-body wb-sub">문서 작성 도구를 주제별로 배우는 다시보기 영상을 모았어요.</p>
        </div>
        <div className="wb-main" data-mk-stack>
          <div className="wb-filters" data-mk-hide-narrow>
            <FilterGroup
              name="분야"
              open
              items={[{ label: "문서 기초", on: true }, { label: "표와 차트" }]}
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

export const WEBINAR_THUMB_ALT = "문서 기초와 입문 두 조건을 고르자 그에 맞는 영상 카드 두 개가 보이는 예시 화면.";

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

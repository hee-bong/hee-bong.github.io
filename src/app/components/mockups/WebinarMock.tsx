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
import { MOCK_TEXT, useMockText } from "./text";

type Video = { title: string; speaker: string; minutes: number };

function Chips() {
  const w = useMockText().webinar;
  return (
    <div className="wb-chips">
      {[w.bridge, w.beginner].map((c) => (
        <span key={c} className="mk-chip mk-chip--accent" aria-pressed="true">
          {c}
          <X size={16} aria-label={w.removeChip(c)} />
        </span>
      ))}
    </div>
  );
}

function VideoCard({ v, poster }: { v: Video; poster: number }) {
  const w = useMockText().webinar;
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
          {w.minutes(v.minutes)}
        </span>
      </span>
      <span className="wb-tags">
        <Tag>{w.beginner}</Tag>
        <Tag>{w.bridge}</Tag>
      </span>
    </li>
  );
}

function FilterGroup({ name, items, open }: { name: string; items?: { label: string; on?: boolean }[]; open: boolean }) {
  const w = useMockText().webinar;
  return (
    <div className="wb-group">
      <span className="wb-group-head">
        <span className="mk-section">{name}</span>
        {open ? null : <span className="mk-meta">{w.all}</span>}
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

export const WEBINAR_ALT = MOCK_TEXT.ko.webinar.alt;

export function WebinarDetail({ theme }: { theme?: MockTheme }) {
  const w = useMockText().webinar;
  return (
    <DetailCanvas theme={theme} label={w.alt}>
      <MockNav items={w.nav} current={w.nav[0]} action={<Button kind="primary">{w.start}</Button>} />
      <div className="wb-body">
        <div className="wb-intro">
          <h3 className="mk-title">{w.title}</h3>
          <p className="mk-body wb-sub">{w.sub}</p>
        </div>
        <div className="wb-main" data-mk-stack>
          <div className="wb-filters" data-mk-hide-narrow>
            <FilterGroup
              name={w.filters.field}
              open
              items={[{ label: w.bridge, on: true }, { label: w.building }]}
            />
            <FilterGroup name={w.filters.product} open={false} />
            <FilterGroup name={w.filters.region} open={false} />
            <FilterGroup name={w.filters.level} open items={[{ label: w.beginner, on: true }, { label: w.intermediate }]} />
          </div>
          <div className="wb-results">
            <div className="wb-result-head">
              <Chips />
              <span className="mk-meta mk-num">{w.count}</span>
              <span className="mk-link mk-body wb-reset">{w.reset}</span>
            </div>
            <ul className="wb-cards" data-mk-stack>
              {w.videos.map((v) => (
                <VideoCard key={v.title} v={v} poster={48} />
              ))}
            </ul>
            <div className="wb-similar">
              <span className="mk-section">{w.similarTitle}</span>
              <ul className="wb-similar-list" data-mk-stack>
                {w.similar.map((v) => (
                  <li key={v.title} className="mk-card wb-similar-row">
                    <span className="wb-play">
                      <Icon as={Play} />
                    </span>
                    <span className="mk-body wb-similar-title">{v.title}</span>
                    <span className="mk-meta mk-num">
                      {v.speaker}, {w.minutes(v.minutes)}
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

export const WEBINAR_THUMB_ALT = MOCK_TEXT.ko.webinar.thumbAlt;

export function WebinarThumb({ theme }: { theme?: MockTheme }) {
  const w = useMockText().webinar;
  return (
    <ThumbCanvas theme={theme} label={w.thumbAlt}>
      <MockNav items={w.navThumb} current={w.navThumb[0]} action={<Button kind="primary">{w.start}</Button>} />
      <div className="wb-thumb">
        <Chips />
        <ul className="wb-cards wb-cards--thumb">
          {w.videos.slice(0, 2).map((v) => (
            <VideoCard key={v.title} v={v} poster={40} />
          ))}
        </ul>
      </div>
    </ThumbCanvas>
  );
}

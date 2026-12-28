/**
 * 프로젝트 4. 날짜로 찾는 행사 페이지.
 * 강조할 한 지점: 캘린더에서 선택한 18일 (라벤더 면은 이 칸 하나뿐).
 * 2026년 6월: 1일 월요일, 30일 화요일. 오늘 11일(목), 선택 18일(목).
 */
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import {
  Button,
  DetailCanvas,
  Icon,
  ListRow,
  MockNav,
  type MockTheme,
  SearchField,
  Select,
  Status,
  type StatusKind,
  ThumbCanvas,
} from "./Mock";
import "./event.css";

const NAV = ["제품", "활용 사례", "행사", "지원"];
const NAV_THUMB = ["제품", "행사", "지원"];
const EVENT_DAYS = new Set([4, 11, 18, 24]);
const TODAY = 11;
const SELECTED = 18;
const WEEKDAYS = ["월", "화", "수", "목", "금", "토", "일"];

type Ev = { day: number; wd: string; name: string; place: string; kind: StatusKind; status: string };

const ON_SELECTED: Ev[] = [
  { day: 18, wd: "목", name: "교량 설계 워크숍", place: "지역 A, 워크숍", kind: "upcoming", status: "예정" },
  { day: 18, wd: "목", name: "제품 A 활용 세미나", place: "온라인, 세미나", kind: "upcoming", status: "예정" },
];

const OTHERS: Ev[] = [
  { day: 11, wd: "목", name: "구조 해석 기초 교육", place: "지역 B", kind: "live", status: "진행 중" },
  { day: 24, wd: "수", name: "제품 A 신기능 설명회", place: "온라인", kind: "upcoming", status: "예정" },
  { day: 4, wd: "목", name: "사용자 교류 모임", place: "지역 A", kind: "ended", status: "종료" },
];

/** 2026년 6월, 월요일 시작. 1일이 월요일이라 앞 빈칸 없음. */
function weeks(): (number | null)[][] {
  const days: (number | null)[] = Array.from({ length: 30 }, (_, i) => i + 1);
  while (days.length % 7) days.push(null);
  const out: (number | null)[][] = [];
  for (let i = 0; i < days.length; i += 7) out.push(days.slice(i, i + 7));
  return out;
}

function Calendar({ rows, cell }: { rows: (number | null)[][]; cell: 36 | 40 }) {
  return (
    <table className="ev-cal" style={{ ["--cell" as string]: `${cell}px` }}>
      <thead>
        <tr>
          {WEEKDAYS.map((w) => (
            <th key={w} scope="col" className="mk-meta">
              {w}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((wk, i) => (
          <tr key={i}>
            {wk.map((d, j) => (
              <td key={j}>
                {d && (
                  <span
                    className="ev-day mk-num"
                    data-today={d === TODAY ? "true" : undefined}
                    data-selected={d === SELECTED ? "true" : undefined}
                    data-has-event={EVENT_DAYS.has(d) ? "true" : undefined}
                  >
                    {d}
                  </span>
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function MonthHead() {
  return (
    <div className="ev-month">
      <span className="mk-section mk-num">2026년 6월</span>
      <span className="ev-month-nav">
        <span className="mk-iconbtn">
          <Icon as={ChevronLeft} label="이전 달" />
        </span>
        <span className="mk-iconbtn">
          <Icon as={ChevronRight} label="다음 달" />
        </span>
      </span>
    </div>
  );
}

export const EVENT_ALT =
  "2026년 6월 캘린더에서 18일을 누르면 오른쪽에 그날의 행사 두 개가 나오고, 아래에 6월의 다른 행사가 진행 중, 예정, 종료 상태와 함께 보이는 예시 화면.";

export function EventDetail({ theme }: { theme?: MockTheme }) {
  return (
    <DetailCanvas theme={theme} label={EVENT_ALT}>
      <MockNav items={NAV} current="행사" action={<Button kind="primary">시작하기</Button>} />
      <div className="ev-body">
        <div className="ev-tools" data-mk-stack>
          <h3 className="mk-title">행사</h3>
          <div className="ev-search">
            <SearchField placeholder="행사 이름 검색" />
          </div>
          <div className="ev-selects">
            <Select label="지역" value="전체" />
            <Select label="행사 유형" value="전체" />
          </div>
        </div>
        <div className="ev-main" data-mk-stack>
          <div className="mk-card ev-cal-card">
            <MonthHead />
            <Calendar rows={weeks()} cell={36} />
            <div className="ev-legend mk-meta">
              <span>
                <i className="ev-dot" aria-hidden="true" />
                행사 있는 날
              </span>
              <span>
                <i className="ev-today-mark" aria-hidden="true" />
                오늘
              </span>
            </div>
          </div>
          <div className="ev-list">
            <div className="ev-list-head">
              <span className="mk-section">6월 18일 목요일</span>
              <span className="mk-meta mk-num">행사 2개</span>
            </div>
            <ul className="mk-rows">
              {ON_SELECTED.map((e, i) => (
                <ListRow
                  key={e.name}
                  selected={i === 0}
                  lead={e.day}
                  leadSub={e.wd}
                  title={e.name}
                  meta={e.place}
                  end={<Status kind={e.kind}>{e.status}</Status>}
                />
              ))}
            </ul>
            <div className="ev-list-head ev-list-head--next" data-mk-hide-narrow>
              <span className="mk-section">6월의 다른 행사</span>
            </div>
            <ul className="mk-rows" data-mk-hide-narrow>
              {OTHERS.map((e) => (
                <ListRow
                  key={e.name}
                  compact
                  lead={e.day}
                  leadSub={e.wd}
                  title={e.name}
                  meta={e.place}
                  end={<Status kind={e.kind}>{e.status}</Status>}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </DetailCanvas>
  );
}

export const EVENT_THUMB_ALT = "캘린더에서 고른 6월 18일과 그날의 행사 하나를 크게 보여 주는 예시 화면.";

export function EventThumb({ theme }: { theme?: MockTheme }) {
  const rows = weeks().slice(1, 4); // 8~28일, 세 주
  const e = ON_SELECTED[0];
  return (
    <ThumbCanvas theme={theme} label={EVENT_THUMB_ALT}>
      <MockNav items={NAV_THUMB} current="행사" action={<Button kind="primary">시작하기</Button>} />
      <div className="ev-thumb">
        <div className="ev-thumb-cal">
          <span className="mk-section mk-num">2026년 6월</span>
          <Calendar rows={rows} cell={36} />
        </div>
        <div className="mk-card ev-thumb-card">
          <span className="ev-thumb-date mk-meta">
            <Icon as={CalendarDays} />
            6월 18일 목요일
          </span>
          <span className="mk-body ev-thumb-name">{e.name}</span>
          <span className="mk-meta">{e.place}</span>
          <Status kind={e.kind}>{e.status}</Status>
        </div>
      </div>
    </ThumbCanvas>
  );
}

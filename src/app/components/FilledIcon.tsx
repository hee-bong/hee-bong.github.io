/**
 * 사이트 아이콘은 채운 모양(Filled)으로 통일합니다. Material Icons의 기본 Filled 세트를 씁니다.
 * 예시 화면(mockups) 안의 아이콘도 같은 채운 모양을 씁니다(mockups/icons.tsx).
 */
import type { CSSProperties } from "react";
import AlternateEmail from "@mui/icons-material/AlternateEmail";
import ArrowForward from "@mui/icons-material/ArrowForward";
import ArrowOutward from "@mui/icons-material/ArrowOutward";
import ArrowUpward from "@mui/icons-material/ArrowUpward";
import Call from "@mui/icons-material/Call";
import CalendarMonth from "@mui/icons-material/CalendarMonth";
import Close from "@mui/icons-material/Close";
import Dashboard from "@mui/icons-material/Dashboard";
import Edit from "@mui/icons-material/Edit";
import Info from "@mui/icons-material/Info";
import LinkedIn from "@mui/icons-material/LinkedIn";
import Layers from "@mui/icons-material/Layers";
import ManageAccounts from "@mui/icons-material/ManageAccounts";
import PlayCircle from "@mui/icons-material/PlayCircle";
import Public from "@mui/icons-material/Public";
import School from "@mui/icons-material/School";
import Search from "@mui/icons-material/Search";
import Straighten from "@mui/icons-material/Straighten";
import Translate from "@mui/icons-material/Translate";
import Verified from "@mui/icons-material/Verified";
import Web from "@mui/icons-material/Web";

const SET = {
  email: AlternateEmail,
  arrowRight: ArrowForward,
  arrowOut: ArrowOutward,
  arrowUp: ArrowUpward,
  calendar: CalendarMonth,
  phone: Call,
  close: Close,
  layers: Layers,
  play: PlayCircle,
  globe: Public,
  school: School,
  search: Search,
  ruler: Straighten,
  languages: Translate,
  badge: Verified,
  info: Info,
  grid: Dashboard,
  browser: Web,
  pencil: Edit,
  account: ManageAccounts,
  linkedin: LinkedIn,
} as const;

export type FilledIconName = keyof typeof SET;

export function FilledIcon({
  name,
  size = 20,
  className,
  style,
}: {
  name: FilledIconName | string;
  size?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const C = SET[name as FilledIconName] ?? Public;
  return (
    <C
      aria-hidden="true"
      focusable="false"
      className={className}
      style={{ fontSize: size, width: size, height: size, flex: "none", ...style }}
    />
  );
}

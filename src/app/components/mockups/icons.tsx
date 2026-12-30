/**
 * 예시 화면 아이콘: 사이트와 같은 채운 모양(Material Icons Filled)으로 통일합니다.
 * 이름은 예전 선 아이콘과 같게 두어, 화면 코드는 import 줄만 바뀝니다.
 */
import type { ComponentType } from "react";
import MuiCheck from "@mui/icons-material/Check";
import ExpandMore from "@mui/icons-material/ExpandMore";
import MuiChevronLeft from "@mui/icons-material/ChevronLeft";
import MuiChevronRight from "@mui/icons-material/ChevronRight";
import MuiSearch from "@mui/icons-material/Search";
import ArrowForward from "@mui/icons-material/ArrowForward";
import Translate from "@mui/icons-material/Translate";
import MuiLayers from "@mui/icons-material/Layers";
import Place from "@mui/icons-material/Place";
import CalendarMonth from "@mui/icons-material/CalendarMonth";
import WorkspacePremium from "@mui/icons-material/WorkspacePremium";
import Description from "@mui/icons-material/Description";
import Schedule from "@mui/icons-material/Schedule";
import PlayArrow from "@mui/icons-material/PlayArrow";
import Cancel from "@mui/icons-material/Cancel";
import ArrowDownward from "@mui/icons-material/ArrowDownward";
import MuiInfo from "@mui/icons-material/Info";
import AccountCircle from "@mui/icons-material/AccountCircle";
import MuiMail from "@mui/icons-material/Mail";
import MuiPause from "@mui/icons-material/Pause";
import SignLanguage from "@mui/icons-material/SignLanguage";
import VolunteerActivism from "@mui/icons-material/VolunteerActivism";
import UploadFile from "@mui/icons-material/UploadFile";

export interface MockIconProps {
  size?: number;
  className?: string;
  "aria-hidden"?: boolean;
  "aria-label"?: string;
}

export type MockIcon = ComponentType<MockIconProps>;

type MuiIcon = ComponentType<{
  className?: string;
  style?: React.CSSProperties;
  "aria-hidden"?: boolean;
  "aria-label"?: string;
  role?: string;
}>;

function wrap(Mui: MuiIcon): MockIcon {
  return function Filled({ size = 16, className, ...aria }: MockIconProps) {
    return (
      <Mui
        className={className}
        style={{ fontSize: size, width: size, height: size }}
        role={aria["aria-label"] ? "img" : undefined}
        {...aria}
      />
    );
  };
}

export const Check = wrap(MuiCheck);
export const ChevronDown = wrap(ExpandMore);
export const ChevronLeft = wrap(MuiChevronLeft);
export const ChevronRight = wrap(MuiChevronRight);
export const Search = wrap(MuiSearch);
export const ArrowRight = wrap(ArrowForward);
export const Languages = wrap(Translate);
export const Layers = wrap(MuiLayers);
export const MapPin = wrap(Place);
export const CalendarDays = wrap(CalendarMonth);
export const Award = wrap(WorkspacePremium);
export const FileText = wrap(Description);
export const Clock = wrap(Schedule);
export const Play = wrap(PlayArrow);
export const X = wrap(Cancel);
export const ArrowDown = wrap(ArrowDownward);
export const Info = wrap(MuiInfo);
export const UserId = wrap(AccountCircle);
export const Mail = wrap(MuiMail);
export const Pause = wrap(MuiPause);
export const Clap = wrap(SignLanguage);
export const Donate = wrap(VolunteerActivism);
export const Upload = wrap(UploadFile);

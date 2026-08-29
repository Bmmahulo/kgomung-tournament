import { MatchStage, MatchStatus, PlayerPosition, UserRole } from "./types/database";

export const APP_NAME = "Kgomung (Cattle Fest) Tournament";
export const TOURNAMENT_EDITION = "2026 Festive Edition";

export const POSITIONS: { value: PlayerPosition; label: string; full: string }[] = [
  { value: "GK", label: "GK", full: "Goalkeeper" },
  { value: "DF", label: "DF", full: "Defender" },
  { value: "MF", label: "MF", full: "Midfielder" },
  { value: "FW", label: "FW", full: "Forward" },
];

export const STAGES: { value: MatchStage; label: string }[] = [
  { value: "group", label: "Group Stage" },
  { value: "round_of_16", label: "Round of 16" },
  { value: "quarter_final", label: "Quarter-Finals" },
  { value: "semi_final", label: "Semi-Finals" },
  { value: "third_place", label: "3rd Place Playoff" },
  { value: "final", label: "Grand Final" },
];

export const MATCH_STATUS_MAP: Record<MatchStatus, { label: string; isLive: boolean; color: string }> = {
  scheduled: { label: "Scheduled", isLive: false, color: "bg-slate-800 text-slate-300" },
  warmup: { label: "Warm-up", isLive: false, color: "bg-amber-900/60 text-amber-300" },
  first_half: { label: "1st Half", isLive: true, color: "bg-emerald-600 text-white animate-pulse" },
  half_time: { label: "HT", isLive: false, color: "bg-amber-600 text-white" },
  second_half: { label: "2nd Half", isLive: true, color: "bg-emerald-600 text-white animate-pulse" },
  extra_time: { label: "ET", isLive: true, color: "bg-purple-600 text-white animate-pulse" },
  penalties: { label: "Penalties", isLive: true, color: "bg-rose-600 text-white animate-pulse" },
  completed: { label: "Full Time", isLive: false, color: "bg-slate-700 text-slate-200" },
  postponed: { label: "Postponed", isLive: false, color: "bg-red-900/60 text-red-300" },
  cancelled: { label: "Cancelled", isLive: false, color: "bg-red-900/60 text-red-300" },
};

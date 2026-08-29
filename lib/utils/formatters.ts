import { format, parseISO } from "date-fns";
import { MatchStatus, MatchStage } from "../types/database";
import { MATCH_STATUS_MAP, STAGES } from "../constants";

export function formatMatchDate(isoString: string): string {
  try {
    const date = typeof isoString === "string" ? parseISO(isoString) : new Date(isoString);
    return format(date, "EEE, d MMM yyyy • HH:mm");
  } catch {
    return isoString;
  }
}

export function formatShortDate(isoString: string): string {
  try {
    const date = typeof isoString === "string" ? parseISO(isoString) : new Date(isoString);
    return format(date, "d MMM • HH:mm");
  } catch {
    return isoString;
  }
}

export function getStageLabel(stage: MatchStage): string {
  const found = STAGES.find((s) => s.value === stage);
  return found ? found.label : stage;
}

export function getStatusMeta(status: MatchStatus) {
  return MATCH_STATUS_MAP[status] || { label: status, isLive: false, color: "bg-slate-800 text-slate-300" };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    minimumFractionDigits: 2,
  }).format(amount);
}

import Link from "next/link";
import { Match } from "@/lib/types/database";
import { Card } from "../ui/card";
import { LiveBadge } from "../shared/live-badge";
import { Badge } from "../ui/badge";
import { getStageLabel, getStatusMeta, formatShortDate } from "@/lib/utils/formatters";
import { Shield } from "lucide-react";

export function MatchCard({ match }: { match: Match }) {
  const statusMeta = getStatusMeta(match.status);

  return (
    <Link href={`/matches/${match.id}`} className="block group">
      <Card className="p-4 sm:p-5 transition-all duration-200 hover:border-amber-500/50 hover:bg-slate-900/90 group-hover:shadow-amber-500/5">
        
        {/* Top Header: Stage & Status */}
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-400 uppercase tracking-wider">
              {getStageLabel(match.stage)} {match.group ? `• ${match.group.name}` : ""}
            </span>
          </div>
          <div>
            {statusMeta.isLive ? (
              <LiveBadge minute={match.current_minute} />
            ) : (
              <Badge variant="outline" className={statusMeta.color}>
                {match.status === "completed" ? "FT" : formatShortDate(match.match_date)}
              </Badge>
            )}
          </div>
        </div>

        {/* Scoreline Box */}
        <div className="grid grid-cols-7 items-center gap-2 py-1">
          
          {/* Home Team */}
          <div className="col-span-3 flex items-center justify-end gap-3 text-right">
            <span className="font-bold text-sm sm:text-base text-white group-hover:text-amber-400 transition-colors truncate">
              {match.home_team?.name || "Home Team"}
            </span>
            <div className="h-9 w-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center flex-shrink-0 text-slate-400">
              <Shield className="h-5 w-5" />
            </div>
          </div>

          {/* Scores or Time */}
          <div className="col-span-1 flex flex-col items-center justify-center text-center">
            {match.status === "scheduled" ? (
              <span className="text-xs font-bold text-slate-400 px-2 py-1 rounded bg-slate-800/80">
                VS
              </span>
            ) : (
              <div className="flex items-center gap-1.5 text-lg sm:text-2xl font-black text-white bg-slate-950 px-3 py-1 rounded-xl border border-slate-800">
                <span>{match.home_score}</span>
                <span className="text-slate-600 text-sm">:</span>
                <span>{match.away_score}</span>
              </div>
            )}
          </div>

          {/* Away Team */}
          <div className="col-span-3 flex items-center justify-start gap-3 text-left">
            <div className="h-9 w-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center flex-shrink-0 text-slate-400">
              <Shield className="h-5 w-5" />
            </div>
            <span className="font-bold text-sm sm:text-base text-white group-hover:text-amber-400 transition-colors truncate">
              {match.away_team?.name || "Away Team"}
            </span>
          </div>

        </div>

        {/* Footer info: Venue */}
        <div className="mt-4 pt-3 border-t border-slate-800/50 flex items-center justify-between text-[11px] text-slate-500">
          <span>{match.venue}</span>
          <span className="text-amber-400/80 font-medium group-hover:text-amber-300">View Match Center →</span>
        </div>

      </Card>
    </Link>
  );
}

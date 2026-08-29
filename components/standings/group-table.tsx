import { StandingsRow } from "@/lib/types/database";
import { Card } from "../ui/card";
import { Shield } from "lucide-react";
import { cn } from "@/lib/utils";

export function GroupTable({ groupName, standings }: { groupName: string; standings: StandingsRow[] }) {
  return (
    <Card className="overflow-hidden border border-slate-800 bg-slate-900/90 shadow-2xl">
      
      <div className="bg-slate-950/70 border-b border-slate-800 px-5 py-3.5 flex items-center justify-between">
        <h3 className="font-extrabold text-base text-amber-400 tracking-wide uppercase">
          {groupName}
        </h3>
        <span className="text-xs text-slate-500 font-medium">Top 2 advance to Knockouts</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-950/40 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800">
            <tr>
              <th className="py-3 px-3 sm:px-4 w-12 text-center">Pos</th>
              <th className="py-3 px-3 sm:px-4">Club</th>
              <th className="py-3 px-2 text-center">P</th>
              <th className="py-3 px-2 text-center">W</th>
              <th className="py-3 px-2 text-center">D</th>
              <th className="py-3 px-2 text-center">L</th>
              <th className="py-3 px-2 text-center hidden sm:table-cell">GF</th>
              <th className="py-3 px-2 text-center hidden sm:table-cell">GA</th>
              <th className="py-3 px-2 text-center font-bold">GD</th>
              <th className="py-3 px-3 sm:px-4 text-center font-black text-amber-400">PTS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-medium">
            {standings.map((team, index) => {
              const isQualified = index < 2;
              return (
                <tr
                  key={team.team_id}
                  className={cn(
                    "hover:bg-slate-800/40 transition-colors",
                    isQualified && "bg-emerald-950/10"
                  )}
                >
                  <td className="py-3.5 px-3 sm:px-4 text-center font-bold">
                    <span
                      className={cn(
                        "inline-flex h-6 w-6 items-center justify-center rounded-full text-xs",
                        isQualified
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-black"
                          : "text-slate-400"
                      )}
                    >
                      {index + 1}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 sm:px-4 font-bold text-white flex items-center gap-2.5">
                    <div className="h-6 w-6 rounded-md bg-slate-800 flex items-center justify-center flex-shrink-0 text-slate-400">
                      <Shield className="h-3.5 w-3.5" />
                    </div>
                    <span className="truncate max-w-[140px] sm:max-w-none">{team.team_name}</span>
                  </td>
                  <td className="py-3.5 px-2 text-center">{team.played}</td>
                  <td className="py-3.5 px-2 text-center text-emerald-400 font-semibold">{team.won}</td>
                  <td className="py-3.5 px-2 text-center text-slate-400">{team.drawn}</td>
                  <td className="py-3.5 px-2 text-center text-red-400">{team.lost}</td>
                  <td className="py-3.5 px-2 text-center hidden sm:table-cell text-slate-400">{team.goals_for}</td>
                  <td className="py-3.5 px-2 text-center hidden sm:table-cell text-slate-400">{team.goals_against}</td>
                  <td className="py-3.5 px-2 text-center font-bold text-slate-200">
                    {team.goal_difference > 0 ? `+${team.goal_difference}` : team.goal_difference}
                  </td>
                  <td className="py-3.5 px-3 sm:px-4 text-center font-black text-amber-400 text-base">
                    {team.points}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

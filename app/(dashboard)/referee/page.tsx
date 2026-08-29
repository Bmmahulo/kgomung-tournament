import { createClient } from "@/lib/supabase/server";
import { Match } from "@/lib/types/database";
import { RefereeLiveController } from "@/components/referee/live-controller";
import { CalendarCheck } from "lucide-react";

export default async function RefereePage() {
  const supabase = await createClient();

  const { data: matches } = await supabase
    .from("matches")
    .select("*, home_team:teams!home_team_id(*), away_team:teams!away_team_id(*)")
    .order("match_date", { ascending: true });

  const typedMatches = (matches || []) as Match[];

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <CalendarCheck className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">Referee Official Match Console</h1>
            <p className="text-xs text-slate-400">Mobile-optimized match logger for goals, cards, and whistle events</p>
          </div>
        </div>
      </div>

      {typedMatches.length > 0 && (
        <div className="space-y-6">
          <RefereeLiveController match={typedMatches[0]} />
        </div>
      )}
    </div>
  );
}

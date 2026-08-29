import { createClient } from "@/lib/supabase/server";
import { MatchCard } from "@/components/matches/match-card";
import { Match } from "@/lib/types/database";
import { MOCK_MATCHES } from "@/lib/mock-data";
import { Calendar } from "lucide-react";

export default async function MatchesPage() {
  let matches: Match[] = [];

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("matches")
      .select("*, home_team:teams!home_team_id(*), away_team:teams!away_team_id(*), group:groups(*)")
      .order("match_date", { ascending: true });

    matches = (data && data.length > 0 ? data : MOCK_MATCHES) as Match[];
  } catch {
    matches = MOCK_MATCHES;
  }

  return (
    <div className="container mx-auto max-w-6xl px-4 py-8 space-y-6">
      <div className="border-b border-slate-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
            <Calendar className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">Match Center & Fixtures</h1>
            <p className="text-xs sm:text-sm text-slate-400">All festive fixtures, live scores, and match results</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {matches.map((match) => (
          <MatchCard key={match.id} match={match} />
        ))}
      </div>
    </div>
  );
}

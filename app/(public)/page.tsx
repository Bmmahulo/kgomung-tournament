import Link from "next/link";
import { Trophy, Calendar, Table2, Shield, Flame, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MatchCard } from "@/components/matches/match-card";
import { GroupTable } from "@/components/standings/group-table";
import { APP_NAME, TOURNAMENT_EDITION } from "@/lib/constants";
import { createClient } from "@/lib/supabase/server";
import { Match, StandingsRow } from "@/lib/types/database";
import { MOCK_MATCHES, MOCK_STANDINGS } from "@/lib/mock-data";

export default async function HomePage() {
  let matches: Match[] = [];
  let standings: StandingsRow[] = [];

  try {
    const supabase = await createClient();
    const { data: mData } = await supabase
      .from("matches")
      .select("*, home_team:teams!home_team_id(*), away_team:teams!away_team_id(*), group:groups(*)")
      .order("match_date", { ascending: true })
      .limit(3);

    const { data: sData } = await supabase.from("standings_view").select("*");

    matches = (mData && mData.length > 0 ? mData : MOCK_MATCHES) as Match[];
    standings = (sData && sData.length > 0 ? sData : MOCK_STANDINGS) as StandingsRow[];
  } catch {
    matches = MOCK_MATCHES;
    standings = MOCK_STANDINGS;
  }

  const groupAStandings = standings.filter((s) => s.group_name === "Group A");

  return (
    <div className="space-y-12 pb-12">
      <section className="relative overflow-hidden border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 py-16 sm:py-24 px-4">
        <div className="container mx-auto max-w-5xl text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-bold text-amber-400">
            <Flame className="h-4 w-4 fill-amber-400" />
            <span>{TOURNAMENT_EDITION} • THE FESTIVE SHOWDOWN</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white uppercase">
            {APP_NAME}
          </h1>

          <p className="text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto font-medium">
            Live scores, real-time minute feeds, dynamic group standings, and verified squad rosters directly from Kgomung Stadium.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link href="/matches">
              <Button variant="gold" size="lg" className="gap-2">
                <Calendar className="h-5 w-5" />
                <span>Live Fixtures & Results</span>
              </Button>
            </Link>
            <Link href="/standings">
              <Button variant="outline" size="lg" className="gap-2">
                <Table2 className="h-5 w-5" />
                <span>Points Table</span>
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-4 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-amber-400" />
            <h2 className="text-xl font-extrabold text-white">Live & Upcoming Matches</h2>
          </div>
          <Link href="/matches" className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1">
            View All Fixtures <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {matches.map((m) => (
            <MatchCard key={m.id} match={m} />
          ))}
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-4 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Table2 className="h-5 w-5 text-emerald-400" />
            <h2 className="text-xl font-extrabold text-white">Group Standings Highlights</h2>
          </div>
          <Link href="/standings" className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1">
            Full Table <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <GroupTable groupName="Group A" standings={groupAStandings} />
      </section>
    </div>
  );
}

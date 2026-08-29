import { createClient } from "@/lib/supabase/server";
import { Team } from "@/lib/types/database";
import { MOCK_TEAMS } from "@/lib/mock-data";
import { Card } from "@/components/ui/card";
import { Shield } from "lucide-react";
import Link from "next/link";

export default async function TeamsPage() {
  let teams: Team[] = [];

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("teams")
      .select("*, group:groups(*)")
      .eq("status", "approved")
      .order("name", { ascending: true });
    teams = (data && data.length > 0 ? data : MOCK_TEAMS) as Team[];
  } catch {
    teams = MOCK_TEAMS;
  }

  return (
    <div className="container mx-auto max-w-6xl px-4 py-8 space-y-6">
      <div className="border-b border-slate-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">Participating Teams</h1>
            <p className="text-xs sm:text-sm text-slate-400">Official squads competing in the Kgomung Fest</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {teams.map((team) => (
          <Link key={team.id} href={`/teams/${team.id}`}>
            <Card className="p-6 text-center hover:border-amber-500/50 hover:bg-slate-900 transition-all group">
              <div className="h-16 w-16 mx-auto rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 group-hover:scale-105 transition-transform mb-4">
                <Shield className="h-8 w-8 text-amber-400" />
              </div>
              <h3 className="font-extrabold text-white text-base group-hover:text-amber-400 transition-colors">
                {team.name}
              </h3>
              <p className="text-xs font-semibold text-slate-400 uppercase mt-1">
                {team.short_name}
              </p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

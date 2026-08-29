import { createClient } from "@/lib/supabase/server";
import { GroupTable } from "@/components/standings/group-table";
import { StandingsRow } from "@/lib/types/database";
import { MOCK_STANDINGS } from "@/lib/mock-data";
import { Table2 } from "lucide-react";

export default async function StandingsPage() {
  let standings: StandingsRow[] = [];

  try {
    const supabase = await createClient();
    const { data } = await supabase.from("standings_view").select("*");
    standings = (data && data.length > 0 ? data : MOCK_STANDINGS) as StandingsRow[];
  } catch {
    standings = MOCK_STANDINGS;
  }

  const groupA = standings.filter((s) => s.group_name === "Group A");
  const groupB = standings.filter((s) => s.group_name === "Group B");

  return (
    <div className="container mx-auto max-w-6xl px-4 py-8 space-y-8">
      <div className="border-b border-slate-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <Table2 className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">Standings & Points Table</h1>
            <p className="text-xs sm:text-sm text-slate-400">Live group ranking with FIFA tie-breaking rules</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <GroupTable groupName="Group A" standings={groupA} />
        <GroupTable groupName="Group B" standings={groupB} />
      </div>
    </div>
  );
}

import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/actions/auth.actions";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { addPlayer, registerTeam } from "@/lib/actions/team.actions";
import { Plus } from "lucide-react";
import { Input } from "@/components/ui/input";

export default async function TeamManagerPage() {
  const authData = await getCurrentUser();
  const supabase = await createClient();

  const { data: team } = await supabase
    .from("teams")
    .select("*, players(*)")
    .eq("manager_id", authData?.user.id)
    .maybeSingle();

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="border-b border-slate-800 pb-4">
        <h1 className="text-2xl font-black text-white">Team Management Portal</h1>
        <p className="text-xs text-slate-400">Manage player rosters, jersey numbers, and match squad submissions</p>
      </div>

      {!team ? (
        <Card className="p-6">
          <CardHeader className="p-0 mb-4">
            <CardTitle className="text-lg">Register Your Tournament Squad</CardTitle>
          </CardHeader>
          <form action={async (formData: FormData) => {
            'use server';
            await registerTeam(formData);
          }} className="space-y-4">
            <input type="hidden" name="tournament_id" value="aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa" />
            <div>
              <label className="text-xs font-semibold text-slate-300">Team Full Name</label>
              <Input name="name" placeholder="e.g. Bakgatla Warriors" required />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-300">Short Name (3-4 Letters)</label>
              <Input name="short_name" placeholder="e.g. BKW" required maxLength={4} />
            </div>
            <Button variant="gold" type="submit">Submit Team Registration</Button>
          </form>
        </Card>
      ) : (
        <div className="space-y-6">
          <Card className="p-5 flex items-center justify-between border-amber-500/30">
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase">Registered Team</span>
              <h2 className="text-xl font-extrabold text-white">{team.name} ({team.short_name})</h2>
            </div>
            <span className="px-3 py-1 text-xs font-bold rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
              {team.status.toUpperCase()}
            </span>
          </Card>

          <Card className="p-5">
            <h3 className="text-base font-bold text-white mb-4">Add Squad Member</h3>
            <form action={async (formData: FormData) => {
              'use server';
              await addPlayer(formData);
            }} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <input type="hidden" name="team_id" value={team.id} />
              <div className="sm:col-span-2">
                <Input name="full_name" placeholder="Player Full Name" required />
              </div>
              <div>
                <Input name="jersey_number" type="number" min={1} max={99} placeholder="Jersey #" required />
              </div>
              <div>
                <select name="position" className="h-11 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm text-slate-100">
                  <option value="GK">Goalkeeper (GK)</option>
                  <option value="DF">Defender (DF)</option>
                  <option value="MF">Midfielder (MF)</option>
                  <option value="FW">Forward (FW)</option>
                </select>
              </div>
              <div className="sm:col-span-4">
                <Button variant="emerald" size="sm" type="submit" className="gap-2">
                  <Plus className="h-4 w-4" /> Add Player
                </Button>
              </div>
            </form>
          </Card>

          <Card className="p-5">
            <h3 className="text-base font-bold text-white mb-4">Registered Roster ({team.players?.length || 0})</h3>
            <div className="divide-y divide-slate-800">
              {team.players?.map((p: any) => (
                <div key={p.id} className="py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="h-8 w-8 rounded-lg bg-slate-800 font-black text-amber-400 flex items-center justify-center text-sm">
                      {p.jersey_number}
                    </span>
                    <span className="font-bold text-white">{p.full_name}</span>
                  </div>
                  <span className="text-xs font-bold text-slate-400 bg-slate-800 px-2.5 py-1 rounded">
                    {p.position}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

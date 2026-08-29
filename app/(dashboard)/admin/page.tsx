import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { approveTeam, generateGroupSchedule, publishNews } from "@/lib/actions/admin.actions";
import { Settings, ShieldCheck, PlayCircle, Newspaper } from "lucide-react";
import { Input } from "@/components/ui/input";

export default async function AdminPage() {
  const supabase = await createClient();

  const { data: teams } = await supabase.from("teams").select("*, manager:profiles!manager_id(*)");
  const { data: groups } = await supabase.from("groups").select("*");

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
            <Settings className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">Tournament Admin Center</h1>
            <p className="text-xs text-slate-400">Generate automated fixtures, verify teams & publish announcements</p>
          </div>
        </div>
      </div>

      <Card className="p-6">
        <h3 className="text-base font-bold text-white mb-3 flex items-center gap-2">
          <PlayCircle className="h-5 w-5 text-emerald-400" />
          <span>Automated Round-Robin Fixture Engine</span>
        </h3>
        <p className="text-xs text-slate-400 mb-4">
          Runs the Berger tournament scheduling algorithm to generate complete group match days.
        </p>
        <div className="flex flex-wrap gap-3">
          {groups?.map((g) => (
            <form key={g.id} action={async () => {
              'use server';
              await generateGroupSchedule("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa", g.id);
            }}>
              <Button variant="gold" size="sm" type="submit">
                Generate Fixtures for {g.name}
              </Button>
            </form>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-amber-400" />
          <span>Team Approval & Group Assignment</span>
        </h3>
        <div className="divide-y divide-slate-800">
          {teams?.map((t) => (
            <div key={t.id} className="py-3 flex items-center justify-between">
              <div>
                <span className="font-bold text-white">{t.name} ({t.short_name})</span>
                <span className="text-xs block text-slate-400">Manager: {t.manager?.full_name}</span>
              </div>
              <div className="flex items-center gap-2">
                <form action={async () => {
                  'use server';
                  await approveTeam(t.id, true);
                }}>
                  <Button variant="emerald" size="sm" type="submit">Approve</Button>
                </form>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
          <Newspaper className="h-5 w-5 text-purple-400" />
          <span>Publish Tournament Press Release</span>
        </h3>
        <form action={async (formData: FormData) => {
          'use server';
          await publishNews(formData);
        }} className="space-y-3">
          <input type="hidden" name="tournament_id" value="aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa" />
          <Input name="title" placeholder="Announcement Title" required />
          <Input name="summary" placeholder="Brief summary" />
          <textarea
            name="content"
            rows={4}
            required
            placeholder="Full announcement markdown content..."
            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <Button variant="gold" type="submit">Publish to Spectator Feed</Button>
        </form>
      </Card>
    </div>
  );
}

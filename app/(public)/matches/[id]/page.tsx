import { createClient } from "@/lib/supabase/server";
import { Match, MatchEvent } from "@/lib/types/database";
import { Card } from "@/components/ui/card";
import { LiveBadge } from "@/components/shared/live-badge";
import { Badge } from "@/components/ui/badge";
import { getStageLabel, getStatusMeta, formatMatchDate } from "@/lib/utils/formatters";
import { Shield, Goal, AlertCircle, ShieldAlert, Users } from "lucide-react";
import { notFound } from "next/navigation";

export default async function MatchDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: match } = await supabase
    .from("matches")
    .select("*, home_team:teams!home_team_id(*), away_team:teams!away_team_id(*), group:groups(*), referee:profiles!referee_id(*)")
    .eq("id", id)
    .single();

  if (!match) return notFound();

  const { data: events } = await supabase
    .from("match_events")
    .select("*, player:players!player_id(*), team:teams!team_id(*)")
    .eq("match_id", id)
    .order("minute", { ascending: false });

  const typedMatch = match as Match;
  const typedEvents = (events || []) as MatchEvent[];
  const statusMeta = getStatusMeta(typedMatch.status);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 space-y-8">
      <Card className="p-6 sm:p-8 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 border-amber-500/30">
        <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-4 mb-6">
          <span className="font-bold uppercase tracking-wider text-amber-400">
            {getStageLabel(typedMatch.stage)} {typedMatch.group ? `• ${typedMatch.group.name}` : ""}
          </span>
          <div>
            {statusMeta.isLive ? (
              <LiveBadge minute={typedMatch.current_minute} />
            ) : (
              <Badge variant="outline" className={statusMeta.color}>
                {statusMeta.label}
              </Badge>
            )}
          </div>
        </div>

        <div className="grid grid-cols-7 items-center gap-4 text-center">
          <div className="col-span-3 flex flex-col items-center gap-2">
            <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl bg-slate-800 border-2 border-slate-700 flex items-center justify-center text-slate-400 shadow-xl">
              <Shield className="h-8 w-8 sm:h-10 sm:w-10 text-amber-400" />
            </div>
            <h2 className="text-base sm:text-xl font-black text-white">{typedMatch.home_team?.name}</h2>
          </div>

          <div className="col-span-1 flex flex-col items-center">
            {typedMatch.status === "scheduled" ? (
              <span className="text-sm font-black text-slate-500">VS</span>
            ) : (
              <div className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                {typedMatch.home_score} : {typedMatch.away_score}
              </div>
            )}
          </div>

          <div className="col-span-3 flex flex-col items-center gap-2">
            <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl bg-slate-800 border-2 border-slate-700 flex items-center justify-center text-slate-400 shadow-xl">
              <Shield className="h-8 w-8 sm:h-10 sm:w-10 text-amber-400" />
            </div>
            <h2 className="text-base sm:text-xl font-black text-white">{typedMatch.away_team?.name}</h2>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between text-xs text-slate-400">
          <span>Venue: <strong className="text-slate-200">{typedMatch.venue}</strong></span>
          <span>Date: <strong className="text-slate-200">{formatMatchDate(typedMatch.match_date)}</strong></span>
          <span>Official: <strong className="text-slate-200">{typedMatch.referee?.full_name || "Assigned Official"}</strong></span>
        </div>
      </Card>

      <Card className="p-6 space-y-4">
        <h3 className="text-lg font-bold text-white">Match Events Timeline</h3>
        <div className="space-y-3">
          {typedEvents.length > 0 ? (
            typedEvents.map((evt) => {
              const isHome = evt.team_id === typedMatch.home_team_id;
              return (
                <div
                  key={evt.id}
                  className={`flex items-center gap-3 p-3 rounded-xl border border-slate-800/80 bg-slate-950/60 ${
                    isHome ? "border-l-4 border-l-amber-500" : "border-r-4 border-r-emerald-500 flex-row-reverse text-right"
                  }`}
                >
                  <div className="font-black text-amber-400 text-sm w-10 flex-shrink-0 text-center">
                    {evt.minute}'
                  </div>
                  <div className="flex items-center gap-2 flex-1">
                    {evt.event_type === "goal" && <Goal className="h-4 w-4 text-emerald-400" />}
                    {evt.event_type === "yellow_card" && <AlertCircle className="h-4 w-4 text-amber-400" />}
                    {evt.event_type === "red_card" && <ShieldAlert className="h-4 w-4 text-red-500" />}
                    {evt.event_type === "substitution" && <Users className="h-4 w-4 text-purple-400" />}
                    <span className="font-bold text-white text-sm">
                      {evt.player?.full_name || evt.team?.short_name || "Event"}
                    </span>
                    {evt.notes && <span className="text-xs text-slate-400">({evt.notes})</span>}
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-center text-slate-500 py-6 text-sm">No match events logged yet.</p>
          )}
        </div>
      </Card>
    </div>
  );
}

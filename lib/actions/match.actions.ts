'use server';

import { createClient } from "../supabase/server";
import { revalidatePath } from "next/cache";
import { EventType, MatchStatus } from "../types/database";

export async function updateMatchScore(
  matchId: string,
  homeScore: number,
  awayScore: number,
  currentMinute?: number
) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("matches")
    .update({
      home_score: Math.max(0, homeScore),
      away_score: Math.max(0, awayScore),
      current_minute: currentMinute ?? undefined,
    })
    .eq("id", matchId);

  if (error) return { success: false, error: error.message };

  revalidatePath(`/matches/${matchId}`);
  revalidatePath("/matches");
  revalidatePath("/standings");
  return { success: true };
}

export async function updateMatchStatus(matchId: string, status: MatchStatus) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("matches")
    .update({ status })
    .eq("id", matchId);

  if (error) return { success: false, error: error.message };

  revalidatePath(`/matches/${matchId}`);
  revalidatePath("/matches");
  revalidatePath("/standings");
  return { success: true };
}

export async function logMatchEvent(payload: {
  matchId: string;
  teamId: string;
  playerId?: string;
  playerOutId?: string;
  eventType: EventType;
  minute: number;
  notes?: string;
}) {
  const supabase = await createClient();

  const { data, error } = await supabase.from("match_events").insert({
    match_id: payload.matchId,
    team_id: payload.teamId,
    player_id: payload.playerId || null,
    player_out_id: payload.playerOutId || null,
    event_type: payload.eventType,
    minute: payload.minute,
    notes: payload.notes || null,
  }).select().single();

  if (error) return { success: false, error: error.message };

  // If the event is a goal, auto-increment score
  if (payload.eventType === "goal" || payload.eventType === "penalty_goal") {
    const { data: match } = await supabase.from("matches").select("home_team_id, away_team_id, home_score, away_score").eq("id", payload.matchId).single();
    if (match) {
      if (match.home_team_id === payload.teamId) {
        await supabase.from("matches").update({ home_score: match.home_score + 1 }).eq("id", payload.matchId);
      } else {
        await supabase.from("matches").update({ away_score: match.away_score + 1 }).eq("id", payload.matchId);
      }
    }
  }

  revalidatePath(`/matches/${payload.matchId}`);
  revalidatePath("/matches");
  revalidatePath("/standings");
  return { success: true, event: data };
}

export async function removeMatchEvent(eventId: string, matchId: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("match_events").delete().eq("id", eventId);
  if (error) return { success: false, error: error.message };

  revalidatePath(`/matches/${matchId}`);
  revalidatePath("/matches");
  return { success: true };
}

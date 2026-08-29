'use server';

import { createClient } from "../supabase/server";
import { revalidatePath } from "next/cache";
import { generateRoundRobinFixtures } from "../utils/fixture-generator";

export async function approveTeam(teamId: string, approved: boolean, groupId?: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("teams")
    .update({
      status: approved ? "approved" : "rejected",
      group_id: groupId || null,
    })
    .eq("id", teamId);

  if (error) return { success: false, error: error.message };

  revalidatePath("/dashboard/admin");
  revalidatePath("/teams");
  revalidatePath("/standings");
  return { success: true };
}

export async function generateGroupSchedule(tournamentId: string, groupId: string) {
  const supabase = await createClient();

  // Fetch approved teams in this group
  const { data: teams, error: teamErr } = await supabase
    .from("teams")
    .select("id")
    .eq("tournament_id", tournamentId)
    .eq("group_id", groupId)
    .eq("status", "approved");

  if (teamErr || !teams || teams.length < 2) {
    return { success: false, error: "Need at least 2 approved teams in the group" };
  }

  const teamIds = teams.map((t) => t.id);
  const fixtures = generateRoundRobinFixtures(teamIds);

  const matchInserts = fixtures.map((f, idx) => ({
    tournament_id: tournamentId,
    group_id: groupId,
    stage: "group" as const,
    match_number: idx + 1,
    home_team_id: f.home_team_id,
    away_team_id: f.away_team_id,
    home_score: 0,
    away_score: 0,
    status: "scheduled" as const,
    match_date: new Date(Date.now() + (f.round * 24 * 60 * 60 * 1000)).toISOString(),
    venue: "Kgomung Stadium - Pitch 1",
  }));

  const { data, error } = await supabase.from("matches").insert(matchInserts).select();

  if (error) return { success: false, error: error.message };

  revalidatePath("/matches");
  revalidatePath("/dashboard/admin");
  return { success: true, matchesCreated: data.length };
}

export async function publishNews(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "Unauthorized" };

  const tournamentId = formData.get("tournament_id") as string;
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const summary = formData.get("summary") as string | null;
  const imageUrl = formData.get("image_url") as string | null;
  const isPinned = formData.get("is_pinned") === "true";

  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  const { data, error } = await supabase.from("news_announcements").insert({
    tournament_id: tournamentId,
    title,
    slug,
    summary,
    content,
    image_url: imageUrl,
    is_pinned: isPinned,
    is_published: true,
    author_id: user.id,
    published_at: new Date().toISOString(),
  }).select().single();

  if (error) return { success: false, error: error.message };

  revalidatePath("/news");
  revalidatePath("/dashboard/admin");
  return { success: true, article: data };
}

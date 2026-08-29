'use server';

import { createClient } from "../supabase/server";
import { revalidatePath } from "next/cache";
import { PlayerPosition } from "../types/database";

export async function registerTeam(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "Unauthorized" };

  const tournamentId = formData.get("tournament_id") as string;
  const name = formData.get("name") as string;
  const shortName = (formData.get("short_name") as string).toUpperCase();
  const logoUrl = formData.get("logo_url") as string | null;

  const { data, error } = await supabase.from("teams").insert({
    tournament_id: tournamentId,
    name,
    short_name: shortName,
    logo_url: logoUrl,
    manager_id: user.id,
    status: "pending",
  }).select().single();

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/dashboard/team");
  revalidatePath("/teams");
  return { success: true, team: data };
}

export async function addPlayer(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "Unauthorized" };

  const teamId = formData.get("team_id") as string;
  const fullName = formData.get("full_name") as string;
  const jerseyNumber = parseInt(formData.get("jersey_number") as string, 10);
  const position = formData.get("position") as PlayerPosition;
  const dateOfBirth = formData.get("date_of_birth") as string | null;
  const isCaptain = formData.get("is_captain") === "true";

  const { data, error } = await supabase.from("players").insert({
    team_id: teamId,
    full_name: fullName,
    jersey_number: jerseyNumber,
    position,
    date_of_birth: dateOfBirth || null,
    is_captain: isCaptain,
    is_verified: false,
  }).select().single();

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/dashboard/team");
  revalidatePath(`/teams/${teamId}`);
  return { success: true, player: data };
}

export async function deletePlayer(playerId: string, teamId: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("players").delete().eq("id", playerId);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/dashboard/team");
  revalidatePath(`/teams/${teamId}`);
  return { success: true };
}

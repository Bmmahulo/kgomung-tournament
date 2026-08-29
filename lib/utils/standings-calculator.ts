import { Match, StandingsRow, Team } from "../types/database";

/**
 * Computes live group standings on the client/offline from matches and teams.
 */
export function calculateGroupStandings(teams: Team[], matches: Match[]): StandingsRow[] {
  const standingsMap: Record<string, StandingsRow> = {};

  for (const team of teams) {
    standingsMap[team.id] = {
      team_id: team.id,
      team_name: team.name,
      short_name: team.short_name,
      logo_url: team.logo_url,
      tournament_id: team.tournament_id,
      group_id: team.group_id,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      goals_for: 0,
      goals_against: 0,
      goal_difference: 0,
      points: 0,
    };
  }

  const completedGroupMatches = matches.filter(
    (m) => m.status === "completed" && m.stage === "group"
  );

  for (const match of completedGroupMatches) {
    const home = standingsMap[match.home_team_id];
    const away = standingsMap[match.away_team_id];

    if (!home || !away) continue;

    home.played += 1;
    away.played += 1;

    home.goals_for += match.home_score;
    home.goals_against += match.away_score;
    away.goals_for += match.away_score;
    away.goals_against += match.home_score;

    if (match.home_score > match.away_score) {
      home.won += 1;
      home.points += 3;
      away.lost += 1;
    } else if (match.home_score < match.away_score) {
      away.won += 1;
      away.points += 3;
      home.lost += 1;
    } else {
      home.drawn += 1;
      home.points += 1;
      away.drawn += 1;
      away.points += 1;
    }
  }

  // Calculate GD and sort
  return Object.values(standingsMap)
    .map((row) => ({
      ...row,
      goal_difference: row.goals_for - row.goals_against,
    }))
    .sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points;
      if (b.goal_difference !== a.goal_difference) return b.goal_difference - a.goal_difference;
      return b.goals_for - a.goals_for;
    });
}

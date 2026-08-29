export interface GeneratedFixture {
  round: number;
  home_team_id: string;
  away_team_id: string;
}

/**
 * Berger Round-Robin Fixture Generator
 * Rotates teams cyclically so each team plays every other team exactly once.
 */
export function generateRoundRobinFixtures(teamIds: string[]): GeneratedFixture[] {
  if (teamIds.length < 2) return [];

  const teams = [...teamIds];
  const hasDummy = teams.length % 2 !== 0;
  if (hasDummy) {
    teams.push("DUMMY_BYE");
  }

  const numTeams = teams.length;
  const numRounds = numTeams - 1;
  const matchesPerRound = numTeams / 2;
  const fixtures: GeneratedFixture[] = [];

  for (let round = 1; round <= numRounds; round++) {
    for (let match = 0; match < matchesPerRound; match++) {
      const home = teams[match];
      const away = teams[numTeams - 1 - match];

      if (home !== "DUMMY_BYE" && away !== "DUMMY_BYE") {
        fixtures.push({
          round,
          home_team_id: home,
          away_team_id: away,
        });
      }
    }
    // Rotate array preserving the first element
    teams.splice(1, 0, teams.pop()!);
  }

  return fixtures;
}

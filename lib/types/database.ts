export type UserRole = 'admin' | 'referee' | 'team_manager' | 'spectator';
export type TournamentStatus = 'upcoming' | 'registration_open' | 'ongoing' | 'completed' | 'archived';
export type TeamStatus = 'pending' | 'approved' | 'rejected' | 'disqualified';
export type PlayerPosition = 'GK' | 'DF' | 'MF' | 'FW';
export type MatchStage = 'group' | 'round_of_16' | 'quarter_final' | 'semi_final' | 'third_place' | 'final';
export type MatchStatus = 'scheduled' | 'warmup' | 'first_half' | 'half_time' | 'second_half' | 'extra_time' | 'penalties' | 'completed' | 'postponed' | 'cancelled';
export type EventType = 'goal' | 'penalty_goal' | 'own_goal' | 'penalty_miss' | 'yellow_card' | 'red_card' | 'substitution';

export interface Profile {
  id: string;
  full_name: string;
  role: UserRole;
  phone?: string | null;
  avatar_url?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Tournament {
  id: string;
  name: string;
  edition: string;
  year: number;
  status: TournamentStatus;
  start_date: string;
  end_date: string;
  entry_fee: number;
  rules_and_regulations?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Group {
  id: string;
  tournament_id: string;
  name: string;
  created_at: string;
}

export interface Team {
  id: string;
  tournament_id: string;
  group_id?: string | null;
  name: string;
  short_name: string;
  logo_url?: string | null;
  manager_id: string;
  status: TeamStatus;
  paid_fee: boolean;
  payment_reference?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Player {
  id: string;
  team_id: string;
  full_name: string;
  jersey_number: number;
  position: PlayerPosition;
  date_of_birth?: string | null;
  id_document_url?: string | null;
  photo_url?: string | null;
  is_captain: boolean;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface Match {
  id: string;
  tournament_id: string;
  group_id?: string | null;
  stage: MatchStage;
  match_number?: number | null;
  home_team_id: string;
  away_team_id: string;
  home_score: number;
  away_score: number;
  home_penalty_score?: number | null;
  away_penalty_score?: number | null;
  status: MatchStatus;
  current_minute?: number | null;
  match_date: string;
  venue: string;
  referee_id?: string | null;
  notes?: string | null;
  created_at: string;
  updated_at: string;
  home_team?: Team;
  away_team?: Team;
  referee?: Profile;
  group?: Group;
}

export interface MatchEvent {
  id: string;
  match_id: string;
  team_id: string;
  player_id?: string | null;
  player_out_id?: string | null;
  event_type: EventType;
  minute: number;
  extra_minute?: number | null;
  notes?: string | null;
  created_at: string;
  player?: Player;
  player_out?: Player;
  team?: Team;
}

export interface MatchLineup {
  id: string;
  match_id: string;
  team_id: string;
  player_id: string;
  is_starter: boolean;
  position: PlayerPosition;
  jersey_number: number;
  submitted_at: string;
  player?: Player;
}

export interface NewsAnnouncement {
  id: string;
  tournament_id: string;
  title: string;
  slug: string;
  summary?: string | null;
  content: string;
  image_url?: string | null;
  is_pinned: boolean;
  is_published: boolean;
  author_id: string;
  published_at?: string | null;
  created_at: string;
  updated_at: string;
  author?: Profile;
}

export interface StandingsRow {
  team_id: string;
  team_name: string;
  short_name: string;
  logo_url?: string | null;
  tournament_id: string;
  group_id?: string | null;
  group_name?: string | null;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goals_for: number;
  goals_against: number;
  goal_difference: number;
  points: number;
}

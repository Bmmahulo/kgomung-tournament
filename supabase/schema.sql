-- ============================================================================
-- KGOMUNG (CATTLE FEST) SOCCER TOURNAMENT - CORE DATABASE SCHEMA & RLS
-- ============================================================================

-- 1. Enable Required Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. Define Custom Domain ENUM Types
DO $$ BEGIN
    CREATE TYPE public.user_role AS ENUM (
        'admin',
        'referee',
        'team_manager',
        'spectator'
    );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
    CREATE TYPE public.tournament_status AS ENUM (
        'upcoming',
        'registration_open',
        'ongoing',
        'completed',
        'archived'
    );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
    CREATE TYPE public.team_status AS ENUM (
        'pending',
        'approved',
        'rejected',
        'disqualified'
    );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
    CREATE TYPE public.player_position AS ENUM (
        'GK',   -- Goalkeeper
        'DF',   -- Defender
        'MF',   -- Midfielder
        'FW'    -- Forward
    );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
    CREATE TYPE public.match_stage AS ENUM (
        'group',
        'round_of_16',
        'quarter_final',
        'semi_final',
        'third_place',
        'final'
    );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
    CREATE TYPE public.match_status AS ENUM (
        'scheduled',
        'warmup',
        'first_half',
        'half_time',
        'second_half',
        'extra_time',
        'penalties',
        'completed',
        'postponed',
        'cancelled'
    );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
    CREATE TYPE public.event_type AS ENUM (
        'goal',
        'penalty_goal',
        'own_goal',
        'penalty_miss',
        'yellow_card',
        'red_card',
        'substitution'
    );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- ----------------------------------------------------------------------------
-- 3. Core Tables
-- ----------------------------------------------------------------------------

-- A. Profiles (Linked to Supabase Auth)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    role public.user_role NOT NULL DEFAULT 'spectator',
    phone TEXT,
    avatar_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- B. Tournaments
CREATE TABLE IF NOT EXISTS public.tournaments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL DEFAULT 'Kgomung (Cattle Fest)',
    edition TEXT NOT NULL,
    year INTEGER NOT NULL DEFAULT EXTRACT(YEAR FROM CURRENT_DATE),
    status public.tournament_status NOT NULL DEFAULT 'upcoming',
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    entry_fee NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    rules_and_regulations TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_name_edition UNIQUE (name, edition)
);

-- C. Tournament Groups
CREATE TABLE IF NOT EXISTS public.groups (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tournament_id UUID NOT NULL REFERENCES public.tournaments(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_group_per_tournament UNIQUE (tournament_id, name)
);

-- D. Teams
CREATE TABLE IF NOT EXISTS public.teams (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tournament_id UUID NOT NULL REFERENCES public.tournaments(id) ON DELETE CASCADE,
    group_id UUID REFERENCES public.groups(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    short_name VARCHAR(5) NOT NULL,
    logo_url TEXT,
    manager_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
    status public.team_status NOT NULL DEFAULT 'pending',
    paid_fee BOOLEAN NOT NULL DEFAULT FALSE,
    payment_reference TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_team_name_in_tournament UNIQUE (tournament_id, name)
);

-- E. Players
CREATE TABLE IF NOT EXISTS public.players (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    team_id UUID NOT NULL REFERENCES public.teams(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    jersey_number INTEGER NOT NULL CHECK (jersey_number BETWEEN 1 AND 99),
    position public.player_position NOT NULL,
    date_of_birth DATE,
    id_document_url TEXT,
    photo_url TEXT,
    is_captain BOOLEAN NOT NULL DEFAULT FALSE,
    is_verified BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_jersey_per_team UNIQUE (team_id, jersey_number)
);

-- F. Matches
CREATE TABLE IF NOT EXISTS public.matches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tournament_id UUID NOT NULL REFERENCES public.tournaments(id) ON DELETE CASCADE,
    group_id UUID REFERENCES public.groups(id) ON DELETE SET NULL,
    stage public.match_stage NOT NULL DEFAULT 'group',
    match_number INTEGER,
    home_team_id UUID NOT NULL REFERENCES public.teams(id) ON DELETE RESTRICT,
    away_team_id UUID NOT NULL REFERENCES public.teams(id) ON DELETE RESTRICT,
    home_score INTEGER NOT NULL DEFAULT 0 CHECK (home_score >= 0),
    away_score INTEGER NOT NULL DEFAULT 0 CHECK (away_score >= 0),
    home_penalty_score INTEGER DEFAULT NULL CHECK (home_penalty_score >= 0),
    away_penalty_score INTEGER DEFAULT NULL CHECK (away_penalty_score >= 0),
    status public.match_status NOT NULL DEFAULT 'scheduled',
    current_minute INTEGER DEFAULT 0 CHECK (current_minute >= 0),
    match_date TIMESTAMPTZ NOT NULL,
    venue TEXT NOT NULL DEFAULT 'Kgomung Stadium - Pitch 1',
    referee_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_different_teams CHECK (home_team_id <> away_team_id)
);

-- G. Match Events
CREATE TABLE IF NOT EXISTS public.match_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    match_id UUID NOT NULL REFERENCES public.matches(id) ON DELETE CASCADE,
    team_id UUID NOT NULL REFERENCES public.teams(id) ON DELETE CASCADE,
    player_id UUID REFERENCES public.players(id) ON DELETE SET NULL,
    player_out_id UUID REFERENCES public.players(id) ON DELETE SET NULL,
    event_type public.event_type NOT NULL,
    minute INTEGER NOT NULL CHECK (minute >= 1 AND minute <= 130),
    extra_minute INTEGER DEFAULT NULL CHECK (extra_minute >= 1),
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- H. Match Lineups
CREATE TABLE IF NOT EXISTS public.match_lineups (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    match_id UUID NOT NULL REFERENCES public.matches(id) ON DELETE CASCADE,
    team_id UUID NOT NULL REFERENCES public.teams(id) ON DELETE CASCADE,
    player_id UUID NOT NULL REFERENCES public.players(id) ON DELETE CASCADE,
    is_starter BOOLEAN NOT NULL DEFAULT TRUE,
    position public.player_position NOT NULL,
    jersey_number INTEGER NOT NULL,
    submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_player_per_match_lineup UNIQUE (match_id, player_id)
);

-- I. News & Announcements
CREATE TABLE IF NOT EXISTS public.news_announcements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tournament_id UUID NOT NULL REFERENCES public.tournaments(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    slug TEXT NOT NULL,
    summary TEXT,
    content TEXT NOT NULL,
    image_url TEXT,
    is_pinned BOOLEAN NOT NULL DEFAULT FALSE,
    is_published BOOLEAN NOT NULL DEFAULT FALSE,
    author_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
    published_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_news_slug UNIQUE (tournament_id, slug)
);

-- ----------------------------------------------------------------------------
-- 4. Indexes
-- ----------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_teams_tournament ON public.teams(tournament_id);
CREATE INDEX IF NOT EXISTS idx_teams_group ON public.teams(group_id);
CREATE INDEX IF NOT EXISTS idx_teams_manager ON public.teams(manager_id);
CREATE INDEX IF NOT EXISTS idx_players_team ON public.players(team_id);
CREATE INDEX IF NOT EXISTS idx_matches_tournament ON public.matches(tournament_id);
CREATE INDEX IF NOT EXISTS idx_matches_status_date ON public.matches(status, match_date);
CREATE INDEX IF NOT EXISTS idx_matches_teams ON public.matches(home_team_id, away_team_id);
CREATE INDEX IF NOT EXISTS idx_matches_referee ON public.matches(referee_id);
CREATE INDEX IF NOT EXISTS idx_match_events_match ON public.match_events(match_id);
CREATE INDEX IF NOT EXISTS idx_match_lineups_match ON public.match_lineups(match_id, team_id);
CREATE INDEX IF NOT EXISTS idx_news_published ON public.news_announcements(is_published, published_at DESC);

-- ----------------------------------------------------------------------------
-- 5. Helper Functions & Triggers
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DO $$ BEGIN
    CREATE TRIGGER trg_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
    CREATE TRIGGER trg_tournaments_updated_at BEFORE UPDATE ON public.tournaments FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
    CREATE TRIGGER trg_teams_updated_at BEFORE UPDATE ON public.teams FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
    CREATE TRIGGER trg_players_updated_at BEFORE UPDATE ON public.players FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
    CREATE TRIGGER trg_matches_updated_at BEFORE UPDATE ON public.matches FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
    CREATE TRIGGER trg_news_updated_at BEFORE UPDATE ON public.news_announcements FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, full_name, role, phone, avatar_url)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data->>'full_name', 'New Member'),
        COALESCE((NEW.raw_user_meta_data->>'role')::public.user_role, 'spectator'::public.user_role),
        NEW.raw_user_meta_data->>'phone',
        NEW.raw_user_meta_data->>'avatar_url'
    )
    ON CONFLICT (id) DO UPDATE SET
        full_name = EXCLUDED.full_name,
        role = EXCLUDED.role;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ----------------------------------------------------------------------------
-- 6. Security Definer Helper Functions
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.get_user_role(user_uuid UUID)
RETURNS public.user_role AS $$
    SELECT role FROM public.profiles WHERE id = user_uuid;
$$ LANGUAGE sql STABLE SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
    SELECT EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = auth.uid() AND role = 'admin'
    );
$$ LANGUAGE sql STABLE SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.is_referee()
RETURNS BOOLEAN AS $$
    SELECT EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = auth.uid() AND role = 'referee'
    );
$$ LANGUAGE sql STABLE SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.is_team_manager(target_team_id UUID)
RETURNS BOOLEAN AS $$
    SELECT EXISTS (
        SELECT 1 FROM public.teams
        WHERE id = target_team_id AND manager_id = auth.uid()
    );
$$ LANGUAGE sql STABLE SECURITY DEFINER;

-- ----------------------------------------------------------------------------
-- 7. Row Level Security Policies
-- ----------------------------------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tournaments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.players ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.match_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.match_lineups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news_announcements ENABLE ROW LEVEL SECURITY;

-- Profiles
CREATE POLICY "Profiles: Public select" ON public.profiles FOR SELECT USING (TRUE);
CREATE POLICY "Profiles: Self update" ON public.profiles FOR UPDATE USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
CREATE POLICY "Profiles: Admin full" ON public.profiles FOR ALL USING (public.is_admin());

-- Tournaments
CREATE POLICY "Tournaments: Public read" ON public.tournaments FOR SELECT USING (TRUE);
CREATE POLICY "Tournaments: Admin modify" ON public.tournaments FOR ALL USING (public.is_admin());

-- Groups
CREATE POLICY "Groups: Public read" ON public.groups FOR SELECT USING (TRUE);
CREATE POLICY "Groups: Admin manage" ON public.groups FOR ALL USING (public.is_admin());

-- Teams
CREATE POLICY "Teams: Public read approved" ON public.teams FOR SELECT USING (status = 'approved' OR manager_id = auth.uid() OR public.is_admin());
CREATE POLICY "Teams: Manager register" ON public.teams FOR INSERT WITH CHECK (auth.uid() = manager_id);
CREATE POLICY "Teams: Manager update pending" ON public.teams FOR UPDATE USING (manager_id = auth.uid() AND status <> 'approved') WITH CHECK (manager_id = auth.uid());
CREATE POLICY "Teams: Admin manage" ON public.teams FOR ALL USING (public.is_admin());

-- Players
CREATE POLICY "Players: Public read approved" ON public.players FOR SELECT USING (
    EXISTS (
        SELECT 1 FROM public.teams t
        WHERE t.id = team_id AND (t.status = 'approved' OR t.manager_id = auth.uid())
    ) OR public.is_admin()
);
CREATE POLICY "Players: Manager insert" ON public.players FOR INSERT WITH CHECK (public.is_team_manager(team_id) OR public.is_admin());
CREATE POLICY "Players: Manager update" ON public.players FOR UPDATE USING (public.is_team_manager(team_id) OR public.is_admin());
CREATE POLICY "Players: Manager delete" ON public.players FOR DELETE USING (public.is_team_manager(team_id) OR public.is_admin());

-- Matches
CREATE POLICY "Matches: Public read" ON public.matches FOR SELECT USING (TRUE);
CREATE POLICY "Matches: Referee update score" ON public.matches FOR UPDATE USING (referee_id = auth.uid() OR public.is_admin()) WITH CHECK (referee_id = auth.uid() OR public.is_admin());
CREATE POLICY "Matches: Admin manage" ON public.matches FOR ALL USING (public.is_admin());

-- Match Events
CREATE POLICY "Match Events: Public read" ON public.match_events FOR SELECT USING (TRUE);
CREATE POLICY "Match Events: Referee log" ON public.match_events FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM public.matches m WHERE m.id = match_id AND (m.referee_id = auth.uid() OR public.is_admin()))
);
CREATE POLICY "Match Events: Referee manage" ON public.match_events FOR ALL USING (
    EXISTS (SELECT 1 FROM public.matches m WHERE m.id = match_id AND (m.referee_id = auth.uid() OR public.is_admin()))
);

-- Match Lineups
CREATE POLICY "Match Lineups: Public read" ON public.match_lineups FOR SELECT USING (TRUE);
CREATE POLICY "Match Lineups: Manager submit" ON public.match_lineups FOR INSERT WITH CHECK (public.is_team_manager(team_id) OR public.is_admin());
CREATE POLICY "Match Lineups: Manager update" ON public.match_lineups FOR UPDATE USING (public.is_team_manager(team_id) OR public.is_admin());

-- News
CREATE POLICY "News: Public read" ON public.news_announcements FOR SELECT USING (is_published = TRUE OR public.is_admin());
CREATE POLICY "News: Admin manage" ON public.news_announcements FOR ALL USING (public.is_admin());

-- ----------------------------------------------------------------------------
-- 8. Standings Calculation View
-- ----------------------------------------------------------------------------
CREATE OR REPLACE VIEW public.standings_view AS
WITH match_results AS (
    SELECT
        m.tournament_id,
        m.group_id,
        m.home_team_id AS team_id,
        1 AS played,
        CASE WHEN m.home_score > m.away_score THEN 1 ELSE 0 END AS won,
        CASE WHEN m.home_score = m.away_score THEN 1 ELSE 0 END AS drawn,
        CASE WHEN m.home_score < m.away_score THEN 1 ELSE 0 END AS lost,
        m.home_score AS goals_for,
        m.away_score AS goals_against,
        CASE 
            WHEN m.home_score > m.away_score THEN 3
            WHEN m.home_score = m.away_score THEN 1
            ELSE 0 
        END AS points
    FROM public.matches m
    WHERE m.status = 'completed' AND m.stage = 'group'

    UNION ALL

    SELECT
        m.tournament_id,
        m.group_id,
        m.away_team_id AS team_id,
        1 AS played,
        CASE WHEN m.away_score > m.home_score THEN 1 ELSE 0 END AS won,
        CASE WHEN m.away_score = m.home_score THEN 1 ELSE 0 END AS drawn,
        CASE WHEN m.away_score < m.home_score THEN 1 ELSE 0 END AS lost,
        m.away_score AS goals_for,
        m.home_score AS goals_against,
        CASE 
            WHEN m.away_score > m.home_score THEN 3
            WHEN m.away_score = m.home_score THEN 1
            ELSE 0 
        END AS points
    FROM public.matches m
    WHERE m.status = 'completed' AND m.stage = 'group'
)
SELECT
    t.id AS team_id,
    t.name AS team_name,
    t.short_name,
    t.logo_url,
    t.tournament_id,
    t.group_id,
    g.name AS group_name,
    COALESCE(SUM(mr.played), 0)::INT AS played,
    COALESCE(SUM(mr.won), 0)::INT AS won,
    COALESCE(SUM(mr.drawn), 0)::INT AS drawn,
    COALESCE(SUM(mr.lost), 0)::INT AS lost,
    COALESCE(SUM(mr.goals_for), 0)::INT AS goals_for,
    COALESCE(SUM(mr.goals_against), 0)::INT AS goals_against,
    (COALESCE(SUM(mr.goals_for), 0) - COALESCE(SUM(mr.goals_against), 0))::INT AS goal_difference,
    COALESCE(SUM(mr.points), 0)::INT AS points
FROM public.teams t
LEFT JOIN public.groups g ON t.group_id = g.id
LEFT JOIN match_results mr ON t.id = mr.team_id
WHERE t.status = 'approved'
GROUP BY t.id, t.name, t.short_name, t.logo_url, t.tournament_id, t.group_id, g.name
ORDER BY t.group_id, points DESC, (COALESCE(SUM(mr.goals_for), 0) - COALESCE(SUM(mr.goals_against), 0)) DESC, goals_for DESC;

-- ----------------------------------------------------------------------------
-- 9. Realtime Publication Setup
-- ----------------------------------------------------------------------------
ALTER PUBLICATION supabase_realtime ADD TABLE public.matches;
ALTER PUBLICATION supabase_realtime ADD TABLE public.match_events;

-- ----------------------------------------------------------------------------
-- 10. Storage Buckets & Policies
-- ----------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public) 
VALUES 
    ('team-crests', 'team-crests', TRUE),
    ('player-photos', 'player-photos', TRUE),
    ('player-documents', 'player-documents', FALSE),
    ('announcements', 'announcements', TRUE)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public Read Crests" ON storage.objects FOR SELECT USING (bucket_id = 'team-crests');
CREATE POLICY "Public Read Photos" ON storage.objects FOR SELECT USING (bucket_id = 'player-photos');
CREATE POLICY "Public Read News Media" ON storage.objects FOR SELECT USING (bucket_id = 'announcements');
CREATE POLICY "Auth Upload Crests" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'team-crests' AND auth.role() = 'authenticated');
CREATE POLICY "Auth Upload Photos" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'player-photos' AND auth.role() = 'authenticated');
CREATE POLICY "Auth Upload Docs" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'player-documents' AND auth.role() = 'authenticated');
CREATE POLICY "Admin Manage Storage" ON storage.objects FOR ALL USING (public.is_admin());

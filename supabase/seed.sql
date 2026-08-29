-- ============================================================================
-- KGOMUNG (CATTLE FEST) TOURNAMENT - SAMPLE SEED DATA
-- ============================================================================

-- 1. Create Sample Profiles (Pre-seeded dummy UUIDs for mock testing)
INSERT INTO public.profiles (id, full_name, role, phone)
VALUES 
    ('11111111-1111-1111-1111-111111111111', 'Tournament Commissioner (Admin)', 'admin', '+27 71 000 0001'),
    ('22222222-2222-2222-2222-222222222222', 'Chief Referee Kabelo', 'referee', '+27 72 000 0002'),
    ('33333333-3333-3333-3333-333333333333', 'Referee Thabo Dlamini', 'referee', '+27 73 000 0003'),
    ('44444444-4444-4444-4444-444444444444', 'Manager Sipho (Bakgatla)', 'team_manager', '+27 74 000 0004'),
    ('55555555-5555-5555-5555-555555555555', 'Manager Lerato (Cattle Kings)', 'team_manager', '+27 75 000 0005'),
    ('66666666-6666-6666-6666-666666666666', 'Manager David (Marikana FC)', 'team_manager', '+27 76 000 0006'),
    ('77777777-7777-7777-7777-777777777777', 'Manager Kagiso (Moruleng Utd)', 'team_manager', '+27 77 000 0007')
ON CONFLICT (id) DO NOTHING;

-- 2. Create Tournament
INSERT INTO public.tournaments (id, name, edition, year, status, start_date, end_date, entry_fee, rules_and_regulations)
VALUES (
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'Kgomung (Cattle Fest)',
    '2026 Festive Edition',
    2026,
    'ongoing',
    '2026-12-15',
    '2026-12-31',
    1500.00,
    'Official Kgomung Tournament rules: 90-minute matches, standard FIFA rules, 5 substitutions allowed over 3 windows. Group winners and runners-up advance to the Knockout Stage.'
) ON CONFLICT DO NOTHING;

-- 3. Create Groups
INSERT INTO public.groups (id, tournament_id, name)
VALUES 
    ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb1', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Group A'),
    ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb2', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Group B')
ON CONFLICT DO NOTHING;

-- 4. Create Teams
INSERT INTO public.teams (id, tournament_id, group_id, name, short_name, manager_id, status, paid_fee)
VALUES 
    ('cccccccc-cccc-cccc-cccc-cccccccccc01', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb1', 'Bakgatla Warriors', 'BKW', '44444444-4444-4444-4444-444444444444', 'approved', true),
    ('cccccccc-cccc-cccc-cccc-cccccccccc02', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb1', 'Cattle Kings FC', 'CKF', '55555555-5555-5555-5555-555555555555', 'approved', true),
    ('cccccccc-cccc-cccc-cccc-cccccccccc03', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb1', 'Marikana Stars', 'MKS', '66666666-6666-6666-6666-666666666666', 'approved', true),
    ('cccccccc-cccc-cccc-cccc-cccccccccc04', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb1', 'Moruleng United', 'MRU', '77777777-7777-7777-7777-777777777777', 'approved', true),
    
    ('cccccccc-cccc-cccc-cccc-cccccccccc05', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb2', 'Royal Bafokeng Aces', 'RBA', '44444444-4444-4444-4444-444444444444', 'approved', true),
    ('cccccccc-cccc-cccc-cccc-cccccccccc06', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb2', 'Platinum Dynamos', 'PLD', '55555555-5555-5555-5555-555555555555', 'approved', true),
    ('cccccccc-cccc-cccc-cccc-cccccccccc07', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb2', 'Sunset Chiefs', 'SNC', '66666666-6666-6666-6666-666666666666', 'approved', true),
    ('cccccccc-cccc-cccc-cccc-cccccccccc08', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb2', 'Kgomung All Stars', 'KAS', '77777777-7777-7777-7777-777777777777', 'approved', true)
ON CONFLICT DO NOTHING;

-- 5. Seed Players for Team 1 (Bakgatla Warriors)
INSERT INTO public.players (id, team_id, full_name, jersey_number, position, is_captain, is_verified)
VALUES 
    (uuid_generate_v4(), 'cccccccc-cccc-cccc-cccc-cccccccccc01', 'Itumeleng Khune Jr', 1, 'GK', false, true),
    (uuid_generate_v4(), 'cccccccc-cccc-cccc-cccc-cccccccccc01', 'Sipho Mbule', 8, 'MF', true, true),
    (uuid_generate_v4(), 'cccccccc-cccc-cccc-cccc-cccccccccc01', 'Tshepo Gumede', 4, 'DF', false, true),
    (uuid_generate_v4(), 'cccccccc-cccc-cccc-cccc-cccccccccc01', 'Peter Shalulile II', 9, 'FW', false, true),
    (uuid_generate_v4(), 'cccccccc-cccc-cccc-cccc-cccccccccc01', 'Themba Zwane', 10, 'MF', false, true)
ON CONFLICT DO NOTHING;

-- 6. Seed Players for Team 2 (Cattle Kings FC)
INSERT INTO public.players (id, team_id, full_name, jersey_number, position, is_captain, is_verified)
VALUES 
    (uuid_generate_v4(), 'cccccccc-cccc-cccc-cccc-cccccccccc02', 'Ronwen Williams Jr', 1, 'GK', false, true),
    (uuid_generate_v4(), 'cccccccc-cccc-cccc-cccc-cccccccccc02', 'Percy Tau', 11, 'FW', true, true),
    (uuid_generate_v4(), 'cccccccc-cccc-cccc-cccc-cccccccccc02', 'Grant Kekana', 5, 'DF', false, true),
    (uuid_generate_v4(), 'cccccccc-cccc-cccc-cccc-cccccccccc02', 'Teboho Mokoena', 6, 'MF', false, true)
ON CONFLICT DO NOTHING;

-- 7. Seed Sample Matches
INSERT INTO public.matches (id, tournament_id, group_id, stage, match_number, home_team_id, away_team_id, home_score, away_score, status, current_minute, match_date, venue, referee_id)
VALUES 
    -- Live Match
    ('dddddddd-dddd-dddd-dddd-ddddddddddd1', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb1', 'group', 1, 'cccccccc-cccc-cccc-cccc-cccccccccc01', 'cccccccc-cccc-cccc-cccc-cccccccccc02', 2, 1, 'second_half', 67, NOW() - INTERVAL '1 hour', 'Kgomung Stadium - Pitch 1', '22222222-2222-2222-2222-222222222222'),
    -- Completed Match
    ('dddddddd-dddd-dddd-dddd-ddddddddddd2', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb1', 'group', 2, 'cccccccc-cccc-cccc-cccc-cccccccccc03', 'cccccccc-cccc-cccc-cccc-cccccccccc04', 3, 0, 'completed', 90, NOW() - INTERVAL '1 day', 'Kgomung Stadium - Pitch 2', '33333333-3333-3333-3333-333333333333'),
    -- Upcoming Match
    ('dddddddd-dddd-dddd-dddd-ddddddddddd3', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb2', 'group', 3, 'cccccccc-cccc-cccc-cccc-cccccccccc05', 'cccccccc-cccc-cccc-cccc-cccccccccc06', 0, 0, 'scheduled', 0, NOW() + INTERVAL '1 day', 'Kgomung Stadium - Pitch 1', '22222222-2222-2222-2222-222222222222')
ON CONFLICT DO NOTHING;

-- 8. Seed Live Match Events
INSERT INTO public.match_events (match_id, team_id, event_type, minute, notes)
VALUES 
    ('dddddddd-dddd-dddd-dddd-ddddddddddd1', 'cccccccc-cccc-cccc-cccc-cccccccccc01', 'goal', 14, 'Spectacular curling strike into top right corner!'),
    ('dddddddd-dddd-dddd-dddd-ddddddddddd1', 'cccccccc-cccc-cccc-cccc-cccccccccc02', 'yellow_card', 29, 'Tactical foul preventing counter attack'),
    ('dddddddd-dddd-dddd-dddd-ddddddddddd1', 'cccccccc-cccc-cccc-cccc-cccccccccc02', 'goal', 42, 'Header from close-range corner'),
    ('dddddddd-dddd-dddd-dddd-ddddddddddd1', 'cccccccc-cccc-cccc-cccc-cccccccccc01', 'goal', 58, 'Penalty kick converted')
ON CONFLICT DO NOTHING;

-- 9. Seed Tournament News
INSERT INTO public.news_announcements (id, tournament_id, title, slug, summary, content, is_pinned, is_published, author_id, published_at)
VALUES (
    uuid_generate_v4(),
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'Welcome to the 2026 Kgomung (Cattle Fest) Soccer Tournament!',
    'welcome-to-kgomung-2026',
    'Eight elite squads clash for festive soccer supremacy and grand championship prizes in Kgomung.',
    'We are thrilled to welcome all players, team managers, officials, and passionate spectators to the annual **Kgomung (Cattle Fest) Soccer Tournament**. Expect world-class grassroots football, live music, festive atmosphere, and fierce sportsmanship across Pitch 1 and Pitch 2.',
    true,
    true,
    '11111111-1111-1111-1111-111111111111',
    NOW()
) ON CONFLICT DO NOTHING;

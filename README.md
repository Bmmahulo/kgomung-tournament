# 🏆 Kgomung (Cattle Fest) Soccer Tournament Web Application

Production-ready, globally accessible web application engineered for the **Kgomung (Cattle Fest) Soccer Tournament**.

---

## ⚡ Tech Stack

- **Framework**: Next.js 15 (App Router, Server Actions, React 19, TypeScript)
- **Styling**: Tailwind CSS, CSS Custom Variables, Framer Motion, Lucide Icons
- **Database & Auth**: Supabase PostgreSQL, Supabase Auth (`@supabase/ssr`), Row Level Security (RLS)
- **Realtime**: Supabase Realtime WebSocket subscriptions for live match tracking
- **Storage**: Supabase Storage for team crests, player photos, and verification documents
- **AI-Ready**: Native compatibility with local **Qwen2 / Qwen2.5** models for automated commentary & reports

---

## 🚀 Quick Start Guide

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Supabase
1. Create a free project at [Supabase.com](https://supabase.com).
2. Open your Supabase Dashboard -> **SQL Editor**.
3. Paste and run the entire contents of [`supabase/schema.sql`](./supabase/schema.sql).
4. Run [`supabase/seed.sql`](./supabase/seed.sql) to populate sample teams, players, fixtures, and news.
5. In your project settings (**Project Settings -> API**), copy your `Project URL` and `anon public` key.
6. Create `.env.local` and add:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the live app!

---

## 👥 User Roles & Access Control

| Role | Access URL | Capabilities |
| :--- | :--- | :--- |
| **Public Spectator** | `/matches`, `/standings`, `/teams`, `/news` | Live score feed, dynamic group points table, knockout brackets, team rosters, news feed. |
| **Team Manager** | `/dashboard/team` | Team registration, roster management (jersey #, positions, photos, player IDs), match-day squad submission. |
| **Match Official / Referee** | `/dashboard/referee` | Mobile touch console for live scoring, minute tracking, goals, yellow/red cards, substitutions, half/full-time whistle. |
| **Tournament Admin** | `/dashboard/admin` | Automated Round-Robin / Single Elimination fixture generator, team approvals, payment verification, referee assignments. |

---

## 🧠 Qwen2 AI Integration

This codebase is 100% structured for local or cloud AI models like **Qwen2 / Qwen2.5-Coder**.
To generate match recaps using your local Qwen2 instance:
1. Start Ollama with `ollama run qwen2.5-coder`.
2. The endpoint is configured at `http://localhost:11434/v1`.

---

## 📦 Pushing to Git

```bash
git init
git add .
git commit -m "feat: Kgomung Cattle Fest Tournament Web App"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/kgomung-tournament.git
git push -u origin main
```

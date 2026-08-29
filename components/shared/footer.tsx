import Link from "next/link";
import { Trophy, Heart } from "lucide-react";
import { APP_NAME, TOURNAMENT_EDITION } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950 text-slate-400 py-12 px-4 pb-24 md:pb-12">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Trophy className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-100">{APP_NAME}</p>
              <p className="text-xs text-slate-500">{TOURNAMENT_EDITION} • Festive Football Showdown</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold text-slate-400">
            <Link href="/matches" className="hover:text-amber-400 transition-colors">Fixtures</Link>
            <Link href="/standings" className="hover:text-amber-400 transition-colors">Standings</Link>
            <Link href="/teams" className="hover:text-amber-400 transition-colors">Teams</Link>
            <Link href="/news" className="hover:text-amber-400 transition-colors">Announcements</Link>
            <Link href="/login" className="hover:text-amber-400 transition-colors">Official Portal</Link>
          </div>

        </div>

        <div className="mt-8 pt-8 border-t border-slate-900 text-center text-xs text-slate-600 flex items-center justify-center gap-1">
          <span>Organized with pride for the community. Powered by Next.js & Supabase.</span>
        </div>
      </div>
    </footer>
  );
}

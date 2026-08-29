import Link from "next/link";
import { Trophy, Calendar, Table2, Shield, Newspaper, LogIn } from "lucide-react";
import { APP_NAME, TOURNAMENT_EDITION } from "@/lib/constants";
import { Button } from "../ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
            <Trophy className="h-5 w-5 text-slate-950" />
          </div>
          <div>
            <span className="font-extrabold text-base sm:text-lg tracking-tight text-white block leading-tight">
              Kgomung Fest
            </span>
            <span className="text-[10px] sm:text-xs font-semibold text-amber-400 block tracking-wide">
              {TOURNAMENT_EDITION}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-slate-300">
          <Link href="/matches" className="px-3.5 py-2 rounded-lg hover:text-amber-400 hover:bg-slate-900 transition-colors flex items-center gap-2">
            <Calendar className="h-4 w-4" /> Fixtures & Scores
          </Link>
          <Link href="/standings" className="px-3.5 py-2 rounded-lg hover:text-amber-400 hover:bg-slate-900 transition-colors flex items-center gap-2">
            <Table2 className="h-4 w-4" /> Standings
          </Link>
          <Link href="/teams" className="px-3.5 py-2 rounded-lg hover:text-amber-400 hover:bg-slate-900 transition-colors flex items-center gap-2">
            <Shield className="h-4 w-4" /> Teams
          </Link>
          <Link href="/news" className="px-3.5 py-2 rounded-lg hover:text-amber-400 hover:bg-slate-900 transition-colors flex items-center gap-2">
            <Newspaper className="h-4 w-4" /> News
          </Link>
        </nav>

        {/* Auth Entry */}
        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="gold" size="sm" className="gap-2">
              <LogIn className="h-4 w-4" />
              <span>Portal Login</span>
            </Button>
          </Link>
        </div>

      </div>
    </header>
  );
}

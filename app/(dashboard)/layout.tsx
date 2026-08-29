import { getCurrentUser } from "@/lib/actions/auth.actions";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Trophy, Shield, CalendarCheck, Settings, LogOut } from "lucide-react";
import { signOut } from "@/lib/actions/auth.actions";
import { Button } from "@/components/ui/button";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const authData = await getCurrentUser();
  if (!authData) redirect("/login");

  const { profile } = authData;

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col md:flex-row">
      <aside className="w-full md:w-64 border-r border-slate-800 bg-slate-900/90 p-5 flex flex-col justify-between">
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-amber-500 flex items-center justify-center text-slate-950 font-black">
              <Trophy className="h-5 w-5" />
            </div>
            <div>
              <span className="font-black text-sm text-white block">Kgomung Portal</span>
              <span className="text-[10px] uppercase font-bold text-amber-400">{profile?.role || "Spectator"}</span>
            </div>
          </Link>

          <nav className="space-y-1 text-sm font-medium text-slate-300">
            <Link href="/dashboard/team" className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-slate-800 hover:text-white transition-colors">
              <Shield className="h-4 w-4 text-amber-400" /> My Team & Roster
            </Link>
            {(profile?.role === "referee" || profile?.role === "admin") && (
              <Link href="/dashboard/referee" className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-slate-800 hover:text-white transition-colors">
                <CalendarCheck className="h-4 w-4 text-emerald-400" /> Referee Match Logger
              </Link>
            )}
            {profile?.role === "admin" && (
              <Link href="/dashboard/admin" className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-slate-800 hover:text-white transition-colors">
                <Settings className="h-4 w-4 text-purple-400" /> Admin Control
              </Link>
            )}
          </nav>
        </div>

        <form action={signOut} className="pt-6 border-t border-slate-800">
          <Button variant="ghost" size="sm" type="submit" className="w-full justify-start gap-2 text-slate-400 hover:text-red-400">
            <LogOut className="h-4 w-4" /> Sign Out
          </Button>
        </form>
      </aside>

      <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}

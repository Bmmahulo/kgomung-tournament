'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Calendar, Table2, Shield, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/matches", label: "Matches", icon: Calendar },
    { href: "/standings", label: "Tables", icon: Table2 },
    { href: "/teams", label: "Teams", icon: Shield },
    { href: "/dashboard/team", label: "Dashboard", icon: LayoutDashboard },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-slate-800 bg-slate-950/95 backdrop-blur-xl px-2 py-2">
      <div className="flex items-center justify-around">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-1 text-[11px] font-semibold transition-colors",
                isActive ? "text-amber-400" : "text-slate-400 hover:text-slate-200"
              )}
            >
              <Icon className={cn("h-5 w-5", isActive ? "stroke-[2.5]" : "stroke-2")} />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

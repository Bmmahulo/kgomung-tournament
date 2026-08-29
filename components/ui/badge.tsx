import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "gold" | "emerald" | "outline" | "live" | "destructive";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const base = "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors";
  const variants = {
    default: "bg-slate-800 text-slate-200 border border-slate-700",
    gold: "bg-amber-500/20 text-amber-300 border border-amber-500/40",
    emerald: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40",
    outline: "border border-slate-700 text-slate-300",
    live: "bg-red-500 text-white font-bold animate-pulse shadow-sm shadow-red-500/50",
    destructive: "bg-red-500/20 text-red-300 border border-red-500/40",
  };

  return <div className={cn(base, variants[variant], className)} {...props} />;
}

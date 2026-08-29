'use client';

import { useState } from "react";
import { signInWithMagicLink } from "@/lib/actions/auth.actions";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trophy, Mail, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const res = await signInWithMagicLink(formData);

    setLoading(false);
    if (res.success) {
      setSubmitted(true);
    } else {
      setError(res.error || "Failed to send magic link");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-950">
      <Card className="w-full max-w-md border-slate-800 bg-slate-900/90 shadow-2xl p-6 sm:p-8">
        <div className="flex flex-col items-center text-center space-y-3 mb-6">
          <div className="h-12 w-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
            <Trophy className="h-6 w-6" />
          </div>
          <CardTitle className="text-2xl font-black text-white">Kgomung Portal Login</CardTitle>
          <CardDescription>
            Team Managers, Referees & Admins authenticate via secure Magic Link
          </CardDescription>
        </div>

        {submitted ? (
          <div className="p-6 text-center space-y-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-emerald-300">
            <CheckCircle2 className="h-10 w-10 mx-auto text-emerald-400" />
            <p className="text-sm font-semibold">Magic login link dispatched to your email!</p>
            <p className="text-xs text-slate-400">Click the link in your email to instantly access your portal.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 text-xs font-semibold rounded-lg bg-red-950/40 border border-red-500/40 text-red-300">
                {error}
              </div>
            )}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Email Address</label>
              <Input name="email" type="email" required placeholder="manager@kgomungfest.co.za" disabled={loading} />
            </div>
            <Button variant="gold" size="lg" type="submit" disabled={loading} className="w-full gap-2">
              <Mail className="h-4 w-4" />
              <span>{loading ? "Sending Magic Link..." : "Send Magic Link"}</span>
            </Button>
          </form>
        )}

        <div className="mt-6 text-center text-xs text-slate-500">
          <Link href="/" className="hover:text-amber-400">← Back to Spectator Home</Link>
        </div>
      </Card>
    </div>
  );
}

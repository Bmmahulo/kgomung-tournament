'use client';

import { useState } from "react";
import { Match, EventType, MatchStatus } from "@/lib/types/database";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { updateMatchScore, updateMatchStatus, logMatchEvent } from "@/lib/actions/match.actions";
import { Plus, Minus, Goal, AlertCircle, ShieldAlert, Users, Play, Pause, CheckCircle } from "lucide-react";

export function RefereeLiveController({ match }: { match: Match }) {
  const [homeScore, setHomeScore] = useState(match.home_score);
  const [awayScore, setAwayScore] = useState(match.away_score);
  const [minute, setMinute] = useState(match.current_minute || 45);
  const [status, setStatus] = useState<MatchStatus>(match.status);
  const [loading, setLoading] = useState(false);

  const handleScoreChange = async (team: "home" | "away", delta: number) => {
    const newHome = team === "home" ? Math.max(0, homeScore + delta) : homeScore;
    const newAway = team === "away" ? Math.max(0, awayScore + delta) : awayScore;

    setHomeScore(newHome);
    setAwayScore(newAway);

    await updateMatchScore(match.id, newHome, newAway, minute);
  };

  const handleStatusChange = async (newStatus: MatchStatus) => {
    setStatus(newStatus);
    await updateMatchStatus(match.id, newStatus);
  };

  const handleQuickEvent = async (teamId: string, eventType: EventType) => {
    setLoading(true);
    await logMatchEvent({
      matchId: match.id,
      teamId,
      eventType,
      minute,
      notes: `Logged by official at ${minute}'`,
    });
    if (eventType === "goal") {
      if (teamId === match.home_team_id) setHomeScore((s) => s + 1);
      else setAwayScore((s) => s + 1);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      
      {/* Live Match Status Bar */}
      <Card className="border-amber-500/40 bg-slate-900/90 p-5">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">Official Control</span>
            <h2 className="text-xl font-black text-white">{match.home_team?.name} vs {match.away_team?.name}</h2>
          </div>
          <div className="text-right">
            <span className="text-2xl font-black text-emerald-400">{minute}'</span>
            <span className="text-xs block text-slate-400 uppercase">{status}</span>
          </div>
        </div>

        {/* Quick Whistle Actions */}
        <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-800">
          <Button
            variant={status === "first_half" || status === "second_half" ? "emerald" : "outline"}
            size="sm"
            onClick={() => handleStatusChange("first_half")}
          >
            <Play className="h-4 w-4 mr-1.5" /> 1st Half
          </Button>
          <Button
            variant={status === "half_time" ? "gold" : "outline"}
            size="sm"
            onClick={() => handleStatusChange("half_time")}
          >
            <Pause className="h-4 w-4 mr-1.5" /> Half Time
          </Button>
          <Button
            variant={status === "completed" ? "danger" : "outline"}
            size="sm"
            onClick={() => handleStatusChange("completed")}
          >
            <CheckCircle className="h-4 w-4 mr-1.5" /> Full Time
          </Button>
        </div>
      </Card>

      {/* Large Touch Score Stepper */}
      <div className="grid grid-cols-2 gap-4">
        
        {/* Home Team Stepper */}
        <Card className="p-4 text-center border-slate-800">
          <h3 className="font-bold text-sm text-slate-300 truncate mb-2">{match.home_team?.name}</h3>
          <div className="text-5xl font-black text-white my-3">{homeScore}</div>
          <div className="flex justify-center gap-3">
            <Button
              variant="outline"
              size="lg"
              className="h-14 w-14 rounded-2xl text-xl"
              onClick={() => handleScoreChange("home", -1)}
            >
              <Minus className="h-6 w-6" />
            </Button>
            <Button
              variant="gold"
              size="lg"
              className="h-14 w-14 rounded-2xl text-xl"
              onClick={() => handleScoreChange("home", 1)}
            >
              <Plus className="h-6 w-6" />
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-1.5 mt-4 pt-3 border-t border-slate-800">
            <Button variant="outline" size="sm" onClick={() => handleQuickEvent(match.home_team_id, "goal")}>
              <Goal className="h-3.5 w-3.5 text-emerald-400" />
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleQuickEvent(match.home_team_id, "yellow_card")}>
              <AlertCircle className="h-3.5 w-3.5 text-amber-400" />
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleQuickEvent(match.home_team_id, "red_card")}>
              <ShieldAlert className="h-3.5 w-3.5 text-red-500" />
            </Button>
          </div>
        </Card>

        {/* Away Team Stepper */}
        <Card className="p-4 text-center border-slate-800">
          <h3 className="font-bold text-sm text-slate-300 truncate mb-2">{match.away_team?.name}</h3>
          <div className="text-5xl font-black text-white my-3">{awayScore}</div>
          <div className="flex justify-center gap-3">
            <Button
              variant="outline"
              size="lg"
              className="h-14 w-14 rounded-2xl text-xl"
              onClick={() => handleScoreChange("away", -1)}
            >
              <Minus className="h-6 w-6" />
            </Button>
            <Button
              variant="gold"
              size="lg"
              className="h-14 w-14 rounded-2xl text-xl"
              onClick={() => handleScoreChange("away", 1)}
            >
              <Plus className="h-6 w-6" />
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-1.5 mt-4 pt-3 border-t border-slate-800">
            <Button variant="outline" size="sm" onClick={() => handleQuickEvent(match.away_team_id, "goal")}>
              <Goal className="h-3.5 w-3.5 text-emerald-400" />
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleQuickEvent(match.away_team_id, "yellow_card")}>
              <AlertCircle className="h-3.5 w-3.5 text-amber-400" />
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleQuickEvent(match.away_team_id, "red_card")}>
              <ShieldAlert className="h-3.5 w-3.5 text-red-500" />
            </Button>
          </div>
        </Card>

      </div>

    </div>
  );
}

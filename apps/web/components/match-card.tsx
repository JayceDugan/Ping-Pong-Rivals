"use client"

import type { Match } from "@/lib/types"
import { useGame } from "@/components/game-provider"

interface MatchCardProps {
  match: Match
  compact?: boolean
}

export function MatchCard({ match, compact = false }: MatchCardProps) {
  const { state } = useGame()
  const { players } = state

  const winner =
    match.winnerId === "player1" ? players.player1 : players.player2
  const loser =
    match.loserId === "player1" ? players.player1 : players.player2
  const winnerColor =
    match.winnerId === "player1"
      ? "var(--player1)"
      : "var(--player2)"

  const date = new Date(match.date)
  const dateStr = date.toLocaleDateString("en-AU", {
    day: "numeric",
    month: "short",
  })
  const timeStr = date.toLocaleTimeString("en-AU", {
    hour: "2-digit",
    minute: "2-digit",
  })

  if (compact) {
    return (
      <div className="flex items-center justify-between rounded-xl border border-border/40 bg-card/80 px-4 py-2.5 transition-all hover:border-border/70 hover:bg-card">
        <div className="flex items-center gap-2">
          <span className="text-xs">🐾</span>
          <span
            className="text-sm font-bold"
            style={{ color: winnerColor }}
          >
            {winner.name}
          </span>
          <span className="text-xs text-muted-foreground/60">
            def.
          </span>
          <span className="text-sm text-muted-foreground">
            {loser.name}
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-sm font-bold tabular-nums">
            {match.winnerScore}-{match.loserScore}
          </span>
          <span className="text-[10px] text-muted-foreground/60">
            {dateStr}
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border/40 bg-card transition-all hover:border-border/70">
      {/* Top accent line */}
      <div
        className="h-0.5"
        style={{ backgroundColor: winnerColor }}
      />

      <div className="p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs text-muted-foreground/70">
            {dateStr} &middot; {timeStr}
          </span>
          {match.bet && (
            <span className="rounded-full bg-primary/8 px-2.5 py-0.5 text-xs font-medium">
              {match.betStakes === "spicy"
                ? "🌶️"
                : match.betStakes === "medium"
                  ? "🎯"
                  : "☕"}{" "}
              Bet
            </span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span
              className="text-lg font-bold"
              style={{ color: winnerColor }}
            >
              {winner.name} 🐱
            </span>
            <span className="text-sm text-muted-foreground/70">
              vs {loser.name}
            </span>
          </div>
          <span className="text-3xl font-black tabular-nums">
            {match.winnerScore}
            <span className="text-muted-foreground/40">-</span>
            {match.loserScore}
          </span>
        </div>

        {match.bet && (
          <div className="mt-3 rounded-lg bg-primary/5 px-3 py-2 text-sm">
            <span className="font-medium text-primary/70">
              Bet:
            </span>{" "}
            {match.bet}
          </div>
        )}
      </div>
    </div>
  )
}

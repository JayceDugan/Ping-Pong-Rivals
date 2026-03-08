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
      <div className="flex items-center justify-between rounded-lg border border-border/50 bg-card/50 px-3 py-2">
        <div className="flex items-center gap-2">
          <span
            className="text-sm font-bold"
            style={{ color: winnerColor }}
          >
            {winner.name}
          </span>
          <span className="text-xs text-muted-foreground">
            def.
          </span>
          <span className="text-sm text-muted-foreground">
            {loser.name}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-sm font-bold">
            {match.winnerScore}-{match.loserScore}
          </span>
          <span className="text-xs text-muted-foreground">
            {dateStr}
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-border/50 bg-card p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          {dateStr} &middot; {timeStr}
        </span>
        {match.bet && (
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs">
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
            {winner.name}
          </span>
          <span className="text-sm text-muted-foreground">
            vs {loser.name}
          </span>
        </div>
        <span className="text-3xl font-black tabular-nums">
          {match.winnerScore}
          <span className="text-muted-foreground">-</span>
          {match.loserScore}
        </span>
      </div>

      {match.bet && (
        <div className="mt-3 rounded-lg bg-muted/50 px-3 py-2 text-sm">
          <span className="font-medium">Bet:</span> {match.bet}
        </div>
      )}
    </div>
  )
}

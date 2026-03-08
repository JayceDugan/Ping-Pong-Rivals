"use client"

import { useGame } from "@/components/game-provider"
import { getPlayerStats } from "@/lib/stats"
import { cn } from "@workspace/ui/lib/utils"

export function RivalryHeader() {
  const { state } = useGame()
  const { players, matches } = state

  const p1Stats = getPlayerStats(matches, "player1")
  const p2Stats = getPlayerStats(matches, "player2")

  const p1Leading = p1Stats.wins > p2Stats.wins
  const p2Leading = p2Stats.wins > p1Stats.wins
  const tied = p1Stats.wins === p2Stats.wins

  return (
    <div className="relative flex flex-col items-center gap-4 py-6">
      <div className="flex w-full items-center justify-between px-4">
        {/* Player 1 */}
        <div className="flex flex-col items-center gap-1">
          <span
            className={cn(
              "text-sm font-bold uppercase tracking-widest",
              p1Leading
                ? "text-[var(--player1)]"
                : "text-muted-foreground"
            )}
          >
            {players.player1.name}
          </span>
          <span
            className={cn(
              "text-6xl font-black tabular-nums",
              p1Leading
                ? "text-[var(--player1)]"
                : tied
                  ? "text-foreground"
                  : "text-muted-foreground"
            )}
          >
            {p1Stats.wins}
          </span>
          {p1Leading && (
            <span className="text-xs font-medium text-[var(--player1)]">
              LEADING
            </span>
          )}
        </div>

        {/* VS */}
        <div className="flex flex-col items-center">
          <span className="text-2xl font-black tracking-tight text-muted-foreground/50">
            VS
          </span>
        </div>

        {/* Player 2 */}
        <div className="flex flex-col items-center gap-1">
          <span
            className={cn(
              "text-sm font-bold uppercase tracking-widest",
              p2Leading
                ? "text-[var(--player2)]"
                : "text-muted-foreground"
            )}
          >
            {players.player2.name}
          </span>
          <span
            className={cn(
              "text-6xl font-black tabular-nums",
              p2Leading
                ? "text-[var(--player2)]"
                : tied
                  ? "text-foreground"
                  : "text-muted-foreground"
            )}
          >
            {p2Stats.wins}
          </span>
          {p2Leading && (
            <span className="text-xs font-medium text-[var(--player2)]">
              LEADING
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

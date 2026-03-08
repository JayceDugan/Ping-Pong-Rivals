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
    <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-card p-6">
      {/* Decorative gradient blobs */}
      <div
        className="absolute -left-8 -top-8 h-32 w-32 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: "var(--player1)" }}
      />
      <div
        className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: "var(--player2)" }}
      />

      <div className="relative flex w-full items-center justify-between px-2">
        {/* Player 1 */}
        <div className="flex flex-col items-center gap-1.5">
          <span
            className={cn(
              "text-xs font-bold uppercase tracking-[0.2em]",
              p1Leading
                ? "text-[var(--player1)]"
                : "text-muted-foreground"
            )}
          >
            {players.player1.name}
          </span>
          <span
            className={cn(
              "text-6xl font-black tabular-nums transition-all duration-500",
              p1Leading
                ? "text-[var(--player1)] drop-shadow-[0_0_20px_var(--glow-1)]"
                : tied
                  ? "text-foreground"
                  : "text-muted-foreground/60"
            )}
          >
            {p1Stats.wins}
          </span>
          {p1Leading && (
            <span className="rounded-full bg-[var(--player1)]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--player1)]">
              leading
            </span>
          )}
        </div>

        {/* VS */}
        <div className="flex flex-col items-center gap-1">
          <span className="text-xs text-muted-foreground/40">
            🐾
          </span>
          <span className="bg-gradient-to-b from-muted-foreground/40 to-muted-foreground/20 bg-clip-text text-2xl font-black tracking-tight text-transparent">
            VS
          </span>
          <span className="text-xs text-muted-foreground/40">
            🐾
          </span>
        </div>

        {/* Player 2 */}
        <div className="flex flex-col items-center gap-1.5">
          <span
            className={cn(
              "text-xs font-bold uppercase tracking-[0.2em]",
              p2Leading
                ? "text-[var(--player2)]"
                : "text-muted-foreground"
            )}
          >
            {players.player2.name}
          </span>
          <span
            className={cn(
              "text-6xl font-black tabular-nums transition-all duration-500",
              p2Leading
                ? "text-[var(--player2)] drop-shadow-[0_0_20px_var(--glow-2)]"
                : tied
                  ? "text-foreground"
                  : "text-muted-foreground/60"
            )}
          >
            {p2Stats.wins}
          </span>
          {p2Leading && (
            <span className="rounded-full bg-[var(--player2)]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--player2)]">
              leading
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

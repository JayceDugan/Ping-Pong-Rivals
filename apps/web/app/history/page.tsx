"use client"

import { useGame } from "@/components/game-provider"
import { MatchCard } from "@/components/match-card"

export default function HistoryPage() {
  const { state, loaded } = useGame()

  if (!loaded || !state.setupComplete) return null

  const { matches } = state
  const sortedMatches = [...matches].reverse()

  // Group by month
  const grouped = sortedMatches.reduce<
    Record<string, typeof sortedMatches>
  >((acc, match) => {
    const date = new Date(match.date)
    const key = `${date.toLocaleString("en-AU", { month: "long" })} ${date.getFullYear()}`
    if (!acc[key]) acc[key] = []
    acc[key]!.push(match)
    return acc
  }, {})

  return (
    <div className="mx-auto max-w-md space-y-6 px-4 pb-24 pt-8">
      <h1 className="text-center text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground">
        Match History
      </h1>

      {matches.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-4xl">🏓</p>
          <p className="mt-2 text-sm text-muted-foreground">
            No matches yet. Your rivalry story starts with the first
            serve.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(grouped).map(([month, monthMatches]) => (
            <div key={month} className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                {month}
              </h2>
              <div className="relative space-y-3 pl-4">
                {/* Timeline line */}
                <div className="absolute bottom-2 left-[7px] top-2 w-[2px] bg-border/50" />

                {monthMatches!.map((match) => {
                  const winnerColor =
                    match.winnerId === "player1"
                      ? "var(--player1)"
                      : "var(--player2)"
                  return (
                    <div key={match.id} className="relative">
                      {/* Timeline dot */}
                      <div
                        className="absolute -left-[9px] top-4 h-3 w-3 rounded-full border-2 border-background"
                        style={{
                          backgroundColor: winnerColor,
                        }}
                      />
                      <MatchCard match={match} />
                    </div>
                  )
                })}
              </div>
            </div>
          ))}

          {/* Rivalry start marker */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-muted/30 px-3 py-1.5 text-xs text-muted-foreground">
              The rivalry began
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

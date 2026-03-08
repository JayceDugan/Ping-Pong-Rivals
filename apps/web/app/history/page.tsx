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
      <div className="text-center">
        <div className="mb-1 text-lg">📜</div>
        <h1 className="text-xs font-black uppercase tracking-[0.3em] text-muted-foreground">
          Match History
        </h1>
      </div>

      {matches.length === 0 ? (
        <div className="py-12 text-center">
          <div className="animate-float text-4xl">🐱</div>
          <p className="mt-3 text-sm text-muted-foreground">
            No matches yet. The cat is waiting for the first serve!
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(grouped).map(([month, monthMatches]) => (
            <div key={month} className="space-y-3">
              <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                <span>🐾</span> {month}
              </h2>
              <div className="relative space-y-3 pl-5">
                {/* Timeline line */}
                <div className="absolute bottom-2 left-[9px] top-2 w-[2px] rounded-full bg-gradient-to-b from-primary/30 via-border/50 to-transparent" />

                {monthMatches!.map((match, i) => {
                  const winnerColor =
                    match.winnerId === "player1"
                      ? "var(--player1)"
                      : "var(--player2)"
                  return (
                    <div
                      key={match.id}
                      className="animate-slide-up relative"
                      style={{
                        animationDelay: `${i * 60}ms`,
                      }}
                    >
                      {/* Timeline dot — paw-shaped */}
                      <div
                        className="absolute -left-[11px] top-4 flex h-4 w-4 items-center justify-center rounded-full border-2 border-background text-[8px]"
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
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-medium text-primary/70">
              🐱 The rivalry began 🐱
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

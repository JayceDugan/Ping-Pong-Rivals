"use client"

import { useGame } from "@/components/game-provider"
import { SetupDialog } from "@/components/setup-dialog"
import { RivalryHeader } from "@/components/rivalry-header"
import { MatchCard } from "@/components/match-card"
import { getTrashTalk, getRevengePrompt } from "@/lib/trash-talk"
import { getCurrentStreak } from "@/lib/stats"
import { Swords, Flame } from "lucide-react"
import Link from "next/link"
import { Button } from "@workspace/ui/components/button"

export default function HomePage() {
  const { state, loaded } = useGame()

  if (!loaded) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-float text-4xl">🐱</div>
      </div>
    )
  }

  if (!state.setupComplete) {
    return <SetupDialog />
  }

  const { matches, players } = state
  const recentMatches = [...matches].reverse().slice(0, 3)
  const trashTalk = getTrashTalk(
    matches,
    players.player1.name,
    players.player2.name
  )
  const streak = getCurrentStreak(matches)
  const streakName =
    streak.playerId === "player1"
      ? players.player1.name
      : streak.playerId === "player2"
        ? players.player2.name
        : null

  const lastMatch = matches[matches.length - 1]
  const lastLoser = lastMatch
    ? lastMatch.loserId === "player1"
      ? players.player1.name
      : players.player2.name
    : null

  return (
    <div className="mx-auto max-w-md space-y-5 px-4 pb-24 pt-8">
      {/* Title */}
      <div className="text-center">
        <div className="mb-1 text-lg">🐱🏓</div>
        <h1 className="bg-gradient-to-r from-[var(--player1)] via-primary to-[var(--player2)] bg-clip-text text-xs font-black uppercase tracking-[0.3em] text-transparent">
          Ping Pong Rivals
        </h1>
      </div>

      {/* Big rivalry score */}
      <RivalryHeader />

      {/* Streak indicator */}
      {streak.count >= 2 && streakName && (
        <div className="animate-slide-up flex items-center justify-center gap-2 rounded-xl border border-orange-500/20 bg-gradient-to-r from-orange-500/10 via-orange-500/5 to-orange-500/10 px-4 py-2.5">
          <Flame className="h-4 w-4 text-orange-500" />
          <span className="text-sm font-bold text-orange-500">
            {streakName} is on a {streak.count}-game streak
          </span>
          <Flame className="h-4 w-4 text-orange-500" />
        </div>
      )}

      {/* Trash talk */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary/5 via-transparent to-primary/5 px-5 py-4 text-center">
        <span className="absolute left-3 top-1 text-lg opacity-20">
          🐾
        </span>
        <p className="text-sm font-medium italic text-muted-foreground">
          &ldquo;{trashTalk}&rdquo;
        </p>
        <span className="absolute bottom-1 right-3 text-lg opacity-20">
          🐾
        </span>
      </div>

      {/* Revenge prompt */}
      {lastLoser && matches.length > 0 && (
        <div className="text-center">
          <p className="text-xs font-medium text-destructive/80">
            {getRevengePrompt(lastLoser)}
          </p>
        </div>
      )}

      {/* New match CTA */}
      <Link href="/play" className="block">
        <Button className="gradient-primary group w-full gap-2 rounded-xl py-6 text-base font-black text-white shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/30">
          <Swords className="h-5 w-5 transition-transform group-hover:rotate-12" />
          NEW MATCH
        </Button>
      </Link>

      {/* Recent matches */}
      {recentMatches.length > 0 && (
        <div className="space-y-3">
          <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
            <span>🐾</span> Recent Battles
          </h2>
          <div className="space-y-2">
            {recentMatches.map((match, i) => (
              <div
                key={match.id}
                className="animate-slide-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <MatchCard match={match} compact />
              </div>
            ))}
          </div>
          {matches.length > 3 && (
            <Link
              href="/history"
              className="block text-center text-xs font-medium text-primary/70 transition-colors hover:text-primary"
            >
              View all {matches.length} matches &rarr;
            </Link>
          )}
        </div>
      )}

      {/* Empty state */}
      {matches.length === 0 && (
        <div className="space-y-3 py-4 text-center">
          <div className="animate-float text-4xl">🐱</div>
          <p className="text-sm text-muted-foreground">
            The cat is waiting... Time to serve the first ball!
          </p>
        </div>
      )}
    </div>
  )
}

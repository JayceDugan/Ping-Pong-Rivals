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
        <div className="text-muted-foreground">Loading...</div>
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
    <div className="mx-auto max-w-md space-y-6 px-4 pb-24 pt-8">
      {/* Title */}
      <div className="text-center">
        <h1 className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground">
          Ping Pong Rivals
        </h1>
      </div>

      {/* Big rivalry score */}
      <RivalryHeader />

      {/* Streak indicator */}
      {streak.count >= 2 && streakName && (
        <div className="flex items-center justify-center gap-2 rounded-xl border border-orange-500/20 bg-orange-500/5 px-4 py-2.5">
          <Flame className="h-4 w-4 text-orange-500" />
          <span className="text-sm font-bold text-orange-500">
            {streakName} is on a {streak.count}-game streak
          </span>
          <Flame className="h-4 w-4 text-orange-500" />
        </div>
      )}

      {/* Trash talk */}
      <div className="rounded-xl bg-muted/30 px-4 py-3 text-center">
        <p className="text-sm font-medium italic text-muted-foreground">
          &ldquo;{trashTalk}&rdquo;
        </p>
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
        <Button className="w-full gap-2 py-6 text-base font-black">
          <Swords className="h-5 w-5" />
          NEW MATCH
        </Button>
      </Link>

      {/* Recent matches */}
      {recentMatches.length > 0 && (
        <div className="space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
            Recent Battles
          </h2>
          <div className="space-y-2">
            {recentMatches.map((match) => (
              <MatchCard key={match.id} match={match} compact />
            ))}
          </div>
          {matches.length > 3 && (
            <Link
              href="/history"
              className="block text-center text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              View all {matches.length} matches &rarr;
            </Link>
          )}
        </div>
      )}

      {/* Empty state */}
      {matches.length === 0 && (
        <div className="space-y-2 text-center">
          <p className="text-sm text-muted-foreground">
            No matches played yet. Time to break in that table!
          </p>
        </div>
      )}
    </div>
  )
}

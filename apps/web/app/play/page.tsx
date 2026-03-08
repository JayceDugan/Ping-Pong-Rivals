"use client"

import { useState } from "react"
import { useGame } from "@/components/game-provider"
import { ScoreInput } from "@/components/score-input"
import { BetGenerator } from "@/components/bet-generator"
import { Button } from "@workspace/ui/components/button"
import { achievements } from "@/lib/achievements"
import type { Stakes, UnlockedAchievement } from "@/lib/types"
import { Trophy, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { cn } from "@workspace/ui/lib/utils"

export default function PlayPage() {
  const { state, loaded, addMatch } = useGame()
  const [p1Score, setP1Score] = useState(0)
  const [p2Score, setP2Score] = useState(0)
  const [bet, setBet] = useState<string>("")
  const [betStakes, setBetStakes] = useState<Stakes>("low")
  const [result, setResult] = useState<{
    winner: string
    newAchievements: UnlockedAchievement[]
  } | null>(null)

  if (!loaded || !state.setupComplete) return null

  const { players } = state
  const isValid =
    (p1Score === 10 || p2Score === 10) && p1Score !== p2Score

  const handleLog = () => {
    const winnerId =
      p1Score === 10 ? ("player1" as const) : ("player2" as const)
    const loserId =
      p1Score === 10 ? ("player2" as const) : ("player1" as const)

    const newAchievements = addMatch({
      date: new Date().toISOString(),
      winnerId,
      loserId,
      winnerScore: 10,
      loserScore: winnerId === "player1" ? p2Score : p1Score,
      bet: bet || undefined,
      betStakes: bet ? betStakes : undefined,
    })

    const winnerName =
      winnerId === "player1"
        ? players.player1.name
        : players.player2.name

    setResult({ winner: winnerName, newAchievements })
  }

  const handleBetSelect = (selectedBet: string, stakes: Stakes) => {
    setBet(selectedBet)
    setBetStakes(stakes)
  }

  // Result screen
  if (result) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-6 pb-24">
        <div className="w-full max-w-sm space-y-6 text-center">
          <div className="space-y-2">
            <Trophy className="mx-auto h-16 w-16 text-[var(--gold)]" />
            <h1 className="text-3xl font-black">
              {result.winner} wins!
            </h1>
            <p className="font-mono text-xl font-bold tabular-nums">
              {p1Score} - {p2Score}
            </p>
          </div>

          {bet && (
            <div className="rounded-xl bg-[var(--gold)]/10 px-4 py-3">
              <p className="text-sm font-medium">
                <span className="text-[var(--gold)]">Bet:</span>{" "}
                {bet}
              </p>
            </div>
          )}

          {result.newAchievements.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
                Achievements Unlocked!
              </h2>
              {result.newAchievements.map((ua) => {
                const def = achievements.find(
                  (a) => a.id === ua.achievementId
                )
                if (!def) return null
                const playerName =
                  ua.playerId === "player1"
                    ? players.player1.name
                    : players.player2.name
                return (
                  <div
                    key={ua.achievementId}
                    className="rounded-lg border border-[var(--gold)]/30 bg-[var(--gold)]/5 px-3 py-2 text-sm"
                  >
                    <span className="mr-1">{def.icon}</span>
                    <span className="font-bold">{def.name}</span>
                    <span className="text-muted-foreground">
                      {" "}
                      &mdash; {playerName}
                    </span>
                  </div>
                )
              })}
            </div>
          )}

          <div className="flex gap-2">
            <Button
              variant="outline"
              className="flex-1 font-bold"
              onClick={() => {
                setP1Score(0)
                setP2Score(0)
                setBet("")
                setResult(null)
              }}
            >
              Another match
            </Button>
            <Link href="/" className="flex-1">
              <Button className="w-full font-bold">Done</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-md space-y-6 px-4 pb-24 pt-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/">
          <Button variant="ghost" size="icon-sm">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <h1 className="text-lg font-black uppercase tracking-wider">
          Log Match
        </h1>
      </div>

      {/* Score inputs */}
      <div className="rounded-2xl border border-border/50 bg-card p-6">
        <div className="flex items-start justify-between">
          <ScoreInput
            playerName={players.player1.name}
            score={p1Score}
            onScoreChange={setP1Score}
            colorVar="--player1"
            isWinner={p1Score === 10}
          />

          <div className="flex flex-col items-center justify-center pt-8">
            <span className="text-lg font-black text-muted-foreground/40">
              VS
            </span>
          </div>

          <ScoreInput
            playerName={players.player2.name}
            score={p2Score}
            onScoreChange={setP2Score}
            colorVar="--player2"
            isWinner={p2Score === 10}
          />
        </div>

        {!isValid && (p1Score > 0 || p2Score > 0) && (
          <p className="mt-4 text-center text-xs text-muted-foreground">
            One player needs to reach 10 to log the match
          </p>
        )}
      </div>

      {/* Bet Generator */}
      <div className="rounded-2xl border border-border/50 bg-card p-6">
        <BetGenerator
          onBetSelect={handleBetSelect}
          selectedBet={bet}
        />
      </div>

      {/* Log match button */}
      <Button
        onClick={handleLog}
        disabled={!isValid}
        className={cn(
          "w-full py-6 text-base font-black",
          !isValid && "opacity-50"
        )}
      >
        {isValid
          ? `Log ${p1Score === 10 ? players.player1.name : players.player2.name}'s Victory`
          : "Enter final score to log match"}
      </Button>
    </div>
  )
}

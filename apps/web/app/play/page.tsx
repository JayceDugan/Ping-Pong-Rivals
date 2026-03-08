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
          <div className="animate-slide-up space-y-3">
            <div className="relative mx-auto w-fit">
              <Trophy className="mx-auto h-16 w-16 text-[var(--gold)] drop-shadow-[0_0_20px_var(--gold)]" />
              <span className="absolute -right-4 -top-2 animate-float text-2xl">
                🐱
              </span>
            </div>
            <h1 className="bg-gradient-to-r from-[var(--gold)] to-[var(--player1)] bg-clip-text text-3xl font-black text-transparent">
              {result.winner} wins!
            </h1>
            <p className="font-mono text-xl font-bold tabular-nums text-muted-foreground">
              {p1Score} - {p2Score}
            </p>
            <div className="flex justify-center gap-1 text-sm opacity-50">
              <span className="animate-paw-bounce">🐾</span>
              <span
                className="animate-paw-bounce"
                style={{ animationDelay: "0.15s" }}
              >
                🐾
              </span>
              <span
                className="animate-paw-bounce"
                style={{ animationDelay: "0.3s" }}
              >
                🐾
              </span>
            </div>
          </div>

          {bet && (
            <div className="animate-slide-up rounded-xl border border-[var(--gold)]/20 bg-[var(--gold)]/5 px-4 py-3">
              <p className="text-sm font-medium">
                <span className="text-[var(--gold)]">Bet:</span>{" "}
                {bet}
              </p>
            </div>
          )}

          {result.newAchievements.length > 0 && (
            <div className="animate-slide-up space-y-2">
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
                    className="rounded-xl border border-[var(--gold)]/20 bg-[var(--gold)]/5 px-4 py-3 text-sm"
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

          <div className="flex gap-2 pt-2">
            <Button
              variant="outline"
              className="flex-1 rounded-xl font-bold"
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
              <Button className="gradient-primary w-full rounded-xl font-bold text-white shadow-lg shadow-primary/20">
                Done
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-md space-y-5 px-4 pb-24 pt-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/">
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-xl"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <h1 className="flex items-center gap-2 text-lg font-black uppercase tracking-wider">
          <span>🏓</span> Log Match
        </h1>
      </div>

      {/* Score inputs */}
      <div className="overflow-hidden rounded-2xl border border-border/40 bg-card">
        {/* Top gradient accent */}
        <div className="h-1 bg-gradient-to-r from-[var(--player1)] via-primary to-[var(--player2)]" />
        <div className="p-6">
          <div className="flex items-start justify-between">
            <ScoreInput
              playerName={players.player1.name}
              score={p1Score}
              onScoreChange={setP1Score}
              colorVar="--player1"
              isWinner={p1Score === 10}
            />

            <div className="flex flex-col items-center justify-center pt-8">
              <span className="text-lg font-black text-muted-foreground/30">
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
            <p className="mt-4 text-center text-xs text-muted-foreground/70">
              One player needs to reach 10 to log the match
            </p>
          )}
        </div>
      </div>

      {/* Bet Generator */}
      <div className="rounded-2xl border border-border/40 bg-card p-6">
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
          "w-full rounded-xl py-6 text-base font-black transition-all",
          isValid
            ? "gradient-primary text-white shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30"
            : "opacity-40"
        )}
      >
        {isValid
          ? `Log ${p1Score === 10 ? players.player1.name : players.player2.name}'s Victory 🐾`
          : "Enter final score to log match"}
      </Button>
    </div>
  )
}

"use client"

import { useGame } from "@/components/game-provider"
import { getPlayerStats } from "@/lib/stats"
import { achievements } from "@/lib/achievements"
import { AchievementCard } from "@/components/achievement-card"
import { cn } from "@workspace/ui/lib/utils"

function StatRow({
  label,
  value,
}: {
  label: string
  value: string | number
}) {
  return (
    <div className="flex items-center justify-between py-0.5">
      <span className="text-xs text-muted-foreground/70">
        {label}
      </span>
      <span className="font-mono text-sm font-bold tabular-nums">
        {value}
      </span>
    </div>
  )
}

function PlayerStatCard({
  name,
  stats,
  colorVar,
  isLeading,
}: {
  name: string
  stats: ReturnType<typeof getPlayerStats>
  colorVar: string
  isLeading: boolean
}) {
  return (
    <div
      className={cn(
        "relative flex-1 overflow-hidden rounded-xl border p-4",
        isLeading
          ? "border-[var(--gold)]/30 bg-[var(--gold)]/5"
          : "border-border/40 bg-card"
      )}
    >
      {isLeading && (
        <div className="absolute -right-3 -top-3 text-3xl opacity-10">
          👑
        </div>
      )}

      <div className="relative text-center">
        <h3
          className="text-xs font-bold uppercase tracking-[0.15em]"
          style={{ color: `var(${colorVar})` }}
        >
          {name}
        </h3>
        {isLeading && (
          <span className="text-[10px] font-bold text-[var(--gold)]">
            🐱 Leader
          </span>
        )}
      </div>

      <div className="mt-3 space-y-0.5">
        <StatRow label="Wins" value={stats.wins} />
        <StatRow label="Losses" value={stats.losses} />
        <StatRow
          label="Win Rate"
          value={`${Math.round(stats.winRate * 100)}%`}
        />
        <StatRow
          label="Current Streak"
          value={stats.currentStreak}
        />
        <StatRow label="Best Streak" value={stats.bestStreak} />
        <StatRow label="Clean Sweeps" value={stats.cleanSweeps} />
        <StatRow label="Nail Biters" value={stats.nailBiters} />
        <StatRow
          label="Avg Margin"
          value={
            stats.wins > 0 ? stats.averageMargin.toFixed(1) : "—"
          }
        />
      </div>
    </div>
  )
}

export default function StatsPage() {
  const { state, loaded } = useGame()

  if (!loaded || !state.setupComplete) return null

  const { players, matches, unlockedAchievements } = state
  const p1Stats = getPlayerStats(matches, "player1")
  const p2Stats = getPlayerStats(matches, "player2")

  const p1Leading = p1Stats.wins > p2Stats.wins

  return (
    <div className="mx-auto max-w-md space-y-6 px-4 pb-24 pt-8">
      <div className="text-center">
        <div className="mb-1 text-lg">📊</div>
        <h1 className="text-xs font-black uppercase tracking-[0.3em] text-muted-foreground">
          Stats & Achievements
        </h1>
      </div>

      {/* Player stat cards */}
      <div className="flex gap-3">
        <PlayerStatCard
          name={players.player1.name}
          stats={p1Stats}
          colorVar="--player1"
          isLeading={p1Leading}
        />
        <PlayerStatCard
          name={players.player2.name}
          stats={p2Stats}
          colorVar="--player2"
          isLeading={!p1Leading && p2Stats.wins > p1Stats.wins}
        />
      </div>

      {/* Win rate bar */}
      {matches.length > 0 && (
        <div className="space-y-2">
          <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
            <span>🐾</span> Head to Head
          </h2>
          <div className="flex h-5 overflow-hidden rounded-full bg-muted/30">
            <div
              className="flex items-center justify-center rounded-l-full transition-all duration-700"
              style={{
                width: `${Math.max((p1Stats.wins / matches.length) * 100, 2)}%`,
                backgroundColor: "var(--player1)",
              }}
            />
            <div
              className="flex items-center justify-center rounded-r-full transition-all duration-700"
              style={{
                width: `${Math.max((p2Stats.wins / matches.length) * 100, 2)}%`,
                backgroundColor: "var(--player2)",
              }}
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span className="font-medium">
              {players.player1.name}{" "}
              <span className="font-bold text-[var(--player1)]">
                {Math.round(p1Stats.winRate * 100)}%
              </span>
            </span>
            <span className="font-medium">
              <span className="font-bold text-[var(--player2)]">
                {Math.round(p2Stats.winRate * 100)}%
              </span>{" "}
              {players.player2.name}
            </span>
          </div>
        </div>
      )}

      {/* Rivalry numbers */}
      <div className="rounded-xl border border-border/40 bg-card p-4">
        <h2 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
          <span>🐾</span> Rivalry Numbers
        </h2>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-lg bg-primary/5 py-2">
            <p className="text-2xl font-black text-primary">
              {matches.length}
            </p>
            <p className="text-[10px] text-muted-foreground">
              Matches
            </p>
          </div>
          <div className="rounded-lg bg-primary/5 py-2">
            <p className="text-2xl font-black text-primary">
              {matches.reduce(
                (sum, m) => sum + m.winnerScore + m.loserScore,
                0
              )}
            </p>
            <p className="text-[10px] text-muted-foreground">
              Points
            </p>
          </div>
          <div className="rounded-lg bg-primary/5 py-2">
            <p className="text-2xl font-black text-primary">
              {matches.filter((m) => m.bet).length}
            </p>
            <p className="text-[10px] text-muted-foreground">
              Bets
            </p>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
            <span>🏆</span> Achievements
          </h2>
          <span className="rounded-full bg-primary/8 px-2.5 py-0.5 text-xs font-bold text-primary">
            {unlockedAchievements.length} /{" "}
            {achievements.length * 2}
          </span>
        </div>

        <div className="space-y-2">
          {achievements.map((achievement) => {
            const p1Unlock = unlockedAchievements.find(
              (ua) =>
                ua.achievementId === achievement.id &&
                ua.playerId === "player1"
            )
            const p2Unlock = unlockedAchievements.find(
              (ua) =>
                ua.achievementId === achievement.id &&
                ua.playerId === "player2"
            )
            const unlocked = !!p1Unlock || !!p2Unlock
            const unlockedBy = [
              p1Unlock ? players.player1.name : null,
              p2Unlock ? players.player2.name : null,
            ]
              .filter(Boolean)
              .join(" & ")

            return (
              <AchievementCard
                key={achievement.id}
                achievement={achievement}
                unlocked={unlocked}
                unlockedBy={unlockedBy}
              />
            )
          })}
        </div>
      </div>

      {matches.length === 0 && (
        <div className="py-4 text-center">
          <div className="animate-float text-3xl">🐱</div>
          <p className="mt-2 text-sm text-muted-foreground">
            Play some matches to see your stats here!
          </p>
        </div>
      )}
    </div>
  )
}

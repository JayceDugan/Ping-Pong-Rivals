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
    <div className="flex items-center justify-between">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="font-mono text-sm font-bold">{value}</span>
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
        "flex-1 space-y-3 rounded-xl border p-4",
        isLeading
          ? "border-[var(--gold)]/30 bg-[var(--gold)]/5"
          : "border-border/50 bg-card"
      )}
    >
      <div className="text-center">
        <h3
          className="text-sm font-bold uppercase tracking-widest"
          style={{ color: `var(${colorVar})` }}
        >
          {name}
        </h3>
        {isLeading && (
          <span className="text-xs text-[var(--gold)]">Leader</span>
        )}
      </div>

      <div className="space-y-1.5">
        <StatRow label="Wins" value={stats.wins} />
        <StatRow label="Losses" value={stats.losses} />
        <StatRow
          label="Win Rate"
          value={`${Math.round(stats.winRate * 100)}%`}
        />
        <StatRow label="Current Streak" value={stats.currentStreak} />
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
      <h1 className="text-center text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground">
        Stats & Achievements
      </h1>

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
          <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
            Head to Head
          </h2>
          <div className="flex h-4 overflow-hidden rounded-full">
            <div
              className="transition-all duration-500"
              style={{
                width: `${(p1Stats.wins / matches.length) * 100}%`,
                backgroundColor: "var(--player1)",
              }}
            />
            <div
              className="transition-all duration-500"
              style={{
                width: `${(p2Stats.wins / matches.length) * 100}%`,
                backgroundColor: "var(--player2)",
              }}
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>
              {players.player1.name}{" "}
              {Math.round(p1Stats.winRate * 100)}%
            </span>
            <span>
              {Math.round(p2Stats.winRate * 100)}%{" "}
              {players.player2.name}
            </span>
          </div>
        </div>
      )}

      {/* Rivalry numbers */}
      <div className="rounded-xl border border-border/50 bg-card p-4">
        <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">
          Rivalry Numbers
        </h2>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div>
            <p className="text-2xl font-black">{matches.length}</p>
            <p className="text-xs text-muted-foreground">Matches</p>
          </div>
          <div>
            <p className="text-2xl font-black">
              {matches.reduce(
                (sum, m) => sum + m.winnerScore + m.loserScore,
                0
              )}
            </p>
            <p className="text-xs text-muted-foreground">
              Points Played
            </p>
          </div>
          <div>
            <p className="text-2xl font-black">
              {matches.filter((m) => m.bet).length}
            </p>
            <p className="text-xs text-muted-foreground">Bets Made</p>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
            Achievements
          </h2>
          <span className="text-xs text-muted-foreground">
            {unlockedAchievements.length} / {achievements.length * 2}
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
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Play some matches to see your stats here!
          </p>
        </div>
      )}
    </div>
  )
}

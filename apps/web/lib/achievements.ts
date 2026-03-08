import type { Match, PlayerId, PlayerStats, UnlockedAchievement } from "./types"
import { getPlayerStats } from "./stats"

export interface AchievementDef {
  id: string
  name: string
  description: string
  icon: string
  check: (
    stats: PlayerStats,
    matches: Match[],
    playerId: PlayerId
  ) => boolean
}

export const achievements: AchievementDef[] = [
  {
    id: "first-blood",
    name: "First Blood",
    description: "Win your first match",
    icon: "🩸",
    check: (stats) => stats.wins >= 1,
  },
  {
    id: "high-five",
    name: "High Five",
    description: "Win 5 matches",
    icon: "🖐️",
    check: (stats) => stats.wins >= 5,
  },
  {
    id: "perfect-ten",
    name: "Perfect Ten",
    description: "Win 10 matches",
    icon: "🔟",
    check: (stats) => stats.wins >= 10,
  },
  {
    id: "quarter-century",
    name: "Quarter Century",
    description: "Win 25 matches",
    icon: "🏅",
    check: (stats) => stats.wins >= 25,
  },
  {
    id: "clean-sweep",
    name: "Clean Sweep",
    description: "Win a match 10-0",
    icon: "🧹",
    check: (stats) => stats.cleanSweeps >= 1,
  },
  {
    id: "domination",
    name: "Total Domination",
    description: "Win 5 matches 10-0",
    icon: "👑",
    check: (stats) => stats.cleanSweeps >= 5,
  },
  {
    id: "three-peat",
    name: "Three-Peat",
    description: "Win 3 matches in a row",
    icon: "🔥",
    check: (stats) => stats.bestStreak >= 3,
  },
  {
    id: "on-fire",
    name: "On Fire",
    description: "Win 5 matches in a row",
    icon: "🔥",
    check: (stats) => stats.bestStreak >= 5,
  },
  {
    id: "unstoppable",
    name: "Unstoppable",
    description: "Win 10 in a row",
    icon: "⚡",
    check: (stats) => stats.bestStreak >= 10,
  },
  {
    id: "nail-biter",
    name: "Nail Biter",
    description: "Win a match 10-9",
    icon: "😬",
    check: (stats) => stats.nailBiters >= 1,
  },
  {
    id: "heartbreaker",
    name: "Heartbreaker",
    description: "Win 3 matches by 10-9",
    icon: "💔",
    check: (stats) => stats.nailBiters >= 3,
  },
  {
    id: "comeback-kid",
    name: "Comeback Kid",
    description: "Win after losing 3 in a row",
    icon: "💪",
    check: (_stats, matches, playerId) => {
      for (let i = 3; i < matches.length; i++) {
        const current = matches[i]
        if (!current || current.winnerId !== playerId) continue
        const prev3 = matches.slice(i - 3, i)
        if (prev3.every((m) => m.loserId === playerId)) return true
      }
      return false
    },
  },
  {
    id: "the-rivalry",
    name: "The Rivalry Begins",
    description: "Play 10 matches total",
    icon: "⚔️",
    check: (stats) => stats.totalGames >= 10,
  },
  {
    id: "dedicated",
    name: "Dedicated",
    description: "Play 50 matches total",
    icon: "🏓",
    check: (stats) => stats.totalGames >= 50,
  },
  {
    id: "century",
    name: "Century Club",
    description: "Play 100 matches total",
    icon: "💯",
    check: (stats) => stats.totalGames >= 100,
  },
]

export function checkNewAchievements(
  matches: Match[],
  playerId: PlayerId,
  existing: UnlockedAchievement[],
  latestMatchId: string
): UnlockedAchievement[] {
  const stats = getPlayerStats(matches, playerId)
  const existingIds = new Set(
    existing
      .filter((a) => a.playerId === playerId)
      .map((a) => a.achievementId)
  )

  const newUnlocks: UnlockedAchievement[] = []

  for (const achievement of achievements) {
    if (existingIds.has(achievement.id)) continue
    if (achievement.check(stats, matches, playerId)) {
      newUnlocks.push({
        achievementId: achievement.id,
        playerId,
        unlockedAt: new Date().toISOString(),
        matchId: latestMatchId,
      })
    }
  }

  return newUnlocks
}

import type { Match, PlayerId, PlayerStats } from "./types"

export function getPlayerStats(
  matches: Match[],
  playerId: PlayerId
): PlayerStats {
  const wins = matches.filter((m) => m.winnerId === playerId).length
  const losses = matches.filter((m) => m.loserId === playerId).length
  const totalGames = wins + losses

  let currentStreak = 0
  for (let i = matches.length - 1; i >= 0; i--) {
    const match = matches[i]
    if (!match) break
    if (match.winnerId === playerId) {
      currentStreak++
    } else {
      break
    }
  }

  let bestStreak = 0
  let tempStreak = 0
  for (const match of matches) {
    if (match.winnerId === playerId) {
      tempStreak++
      bestStreak = Math.max(bestStreak, tempStreak)
    } else {
      tempStreak = 0
    }
  }

  let worstLossStreak = 0
  let tempLossStreak = 0
  for (const match of matches) {
    if (match.loserId === playerId) {
      tempLossStreak++
      worstLossStreak = Math.max(worstLossStreak, tempLossStreak)
    } else {
      tempLossStreak = 0
    }
  }

  let totalPointsScored = 0
  let totalPointsConceded = 0
  for (const match of matches) {
    if (match.winnerId === playerId) {
      totalPointsScored += match.winnerScore
      totalPointsConceded += match.loserScore
    } else if (match.loserId === playerId) {
      totalPointsScored += match.loserScore
      totalPointsConceded += match.winnerScore
    }
  }

  const cleanSweeps = matches.filter(
    (m) => m.winnerId === playerId && m.loserScore === 0
  ).length

  const nailBiters = matches.filter(
    (m) => m.winnerId === playerId && m.loserScore === 9
  ).length

  const winMatches = matches.filter((m) => m.winnerId === playerId)
  const averageMargin =
    winMatches.length > 0
      ? winMatches.reduce(
          (sum, m) => sum + (m.winnerScore - m.loserScore),
          0
        ) / winMatches.length
      : 0

  return {
    wins,
    losses,
    totalGames,
    winRate: totalGames > 0 ? wins / totalGames : 0,
    currentStreak,
    bestStreak,
    worstLossStreak,
    totalPointsScored,
    totalPointsConceded,
    cleanSweeps,
    nailBiters,
    averageMargin,
  }
}

export function getCurrentStreak(
  matches: Match[]
): { playerId: PlayerId | null; count: number } {
  if (matches.length === 0) return { playerId: null, count: 0 }

  const lastMatch = matches[matches.length - 1]
  if (!lastMatch) return { playerId: null, count: 0 }

  const lastWinner = lastMatch.winnerId
  let count = 0
  for (let i = matches.length - 1; i >= 0; i--) {
    const match = matches[i]
    if (!match) break
    if (match.winnerId === lastWinner) {
      count++
    } else {
      break
    }
  }

  return { playerId: lastWinner, count }
}

export type PlayerId = "player1" | "player2"

export type Stakes = "low" | "medium" | "spicy"

export interface Player {
  id: PlayerId
  name: string
}

export interface Match {
  id: string
  date: string
  winnerId: PlayerId
  loserId: PlayerId
  winnerScore: number
  loserScore: number
  bet?: string
  betStakes?: Stakes
}

export interface UnlockedAchievement {
  achievementId: string
  playerId: PlayerId
  unlockedAt: string
  matchId: string
}

export interface GameState {
  players: {
    player1: Player
    player2: Player
  }
  matches: Match[]
  unlockedAchievements: UnlockedAchievement[]
  setupComplete: boolean
}

export interface PlayerStats {
  wins: number
  losses: number
  totalGames: number
  winRate: number
  currentStreak: number
  bestStreak: number
  worstLossStreak: number
  totalPointsScored: number
  totalPointsConceded: number
  cleanSweeps: number
  nailBiters: number
  averageMargin: number
}

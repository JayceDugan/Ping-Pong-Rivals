import type { GameState } from "./types"

const STORAGE_KEY = "ping-pong-rivalry"

export const defaultGameState: GameState = {
  players: {
    player1: { id: "player1", name: "Jayce" },
    player2: { id: "player2", name: "" },
  },
  matches: [],
  unlockedAchievements: [],
  setupComplete: false,
}

export function loadGameState(): GameState {
  if (typeof window === "undefined") return defaultGameState
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return defaultGameState
    return JSON.parse(stored) as GameState
  } catch {
    return defaultGameState
  }
}

export function saveGameState(state: GameState): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

"use client"

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react"
import type {
  GameState,
  Match,
  UnlockedAchievement,
} from "@/lib/types"
import {
  loadGameState,
  saveGameState,
  defaultGameState,
} from "@/lib/storage"
import { checkNewAchievements } from "@/lib/achievements"

interface GameContextType {
  state: GameState
  loaded: boolean
  addMatch: (match: Omit<Match, "id">) => UnlockedAchievement[]
  completeSetup: (player2Name: string) => void
  resetAll: () => void
}

const GameContext = createContext<GameContextType | null>(null)

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState>(defaultGameState)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setState(loadGameState())
    setLoaded(true)
  }, [])

  const persist = useCallback((next: GameState) => {
    setState(next)
    saveGameState(next)
  }, [])

  const addMatch = useCallback(
    (matchData: Omit<Match, "id">): UnlockedAchievement[] => {
      const id = crypto.randomUUID()
      const match: Match = { ...matchData, id }
      const newMatches = [...state.matches, match]

      const p1Achievements = checkNewAchievements(
        newMatches,
        "player1",
        state.unlockedAchievements,
        id
      )
      const p2Achievements = checkNewAchievements(
        newMatches,
        "player2",
        state.unlockedAchievements,
        id
      )
      const allNew = [...p1Achievements, ...p2Achievements]

      const next: GameState = {
        ...state,
        matches: newMatches,
        unlockedAchievements: [
          ...state.unlockedAchievements,
          ...allNew,
        ],
      }

      persist(next)
      return allNew
    },
    [state, persist]
  )

  const completeSetup = useCallback(
    (player2Name: string) => {
      const next: GameState = {
        ...state,
        players: {
          ...state.players,
          player2: { id: "player2", name: player2Name },
        },
        setupComplete: true,
      }
      persist(next)
    },
    [state, persist]
  )

  const resetAll = useCallback(() => {
    persist(defaultGameState)
  }, [persist])

  return (
    <GameContext.Provider
      value={{ state, loaded, addMatch, completeSetup, resetAll }}
    >
      {children}
    </GameContext.Provider>
  )
}

export function useGame() {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error("useGame must be used within GameProvider")
  return ctx
}

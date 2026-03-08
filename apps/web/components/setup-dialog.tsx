"use client"

import { useState } from "react"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { useGame } from "@/components/game-provider"

export function SetupDialog() {
  const { completeSetup } = useGame()
  const [name, setName] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim()) {
      completeSetup(name.trim())
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      <div className="w-full max-w-sm space-y-8 text-center">
        <div className="space-y-3">
          <div className="animate-float text-6xl">
            <span role="img" aria-label="cat with paddle">
              🐱
            </span>
          </div>
          <h2 className="bg-gradient-to-r from-[var(--player1)] to-[var(--player2)] bg-clip-text text-3xl font-black tracking-tight text-transparent">
            Ping Pong Rivals
          </h2>
          <p className="text-sm text-muted-foreground">
            The table is set. The cats are ready. Who dares to play?
          </p>
          <div className="flex justify-center gap-1 text-lg opacity-40">
            <span className="animate-paw-bounce">🐾</span>
            <span
              className="animate-paw-bounce"
              style={{ animationDelay: "0.2s" }}
            >
              🏓
            </span>
            <span
              className="animate-paw-bounce"
              style={{ animationDelay: "0.4s" }}
            >
              🐾
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2 text-left">
            <label className="text-sm font-medium text-muted-foreground">
              Player 1
            </label>
            <div className="rounded-xl border border-[var(--player1)]/20 bg-[var(--player1)]/5 px-4 py-3 text-sm font-bold text-[var(--player1)]">
              🐱 Jayce
            </div>
          </div>

          <div className="space-y-2 text-left">
            <label className="text-sm font-medium text-muted-foreground">
              Player 2
            </label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter rival's name..."
              className="rounded-xl px-4 py-3 text-sm"
              autoFocus
            />
          </div>

          <Button
            type="submit"
            className="gradient-primary w-full rounded-xl py-6 font-black text-white shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
            disabled={!name.trim()}
          >
            Let the rivalry begin 🐾
          </Button>
        </form>
      </div>
    </div>
  )
}

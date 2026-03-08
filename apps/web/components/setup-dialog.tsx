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
        <div className="space-y-2">
          <h1 className="text-5xl">🏓</h1>
          <h2 className="text-2xl font-black tracking-tight">
            Ping Pong Rivals
          </h2>
          <p className="text-sm text-muted-foreground">
            The table is set. The rivalry awaits.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2 text-left">
            <label className="text-sm font-medium text-muted-foreground">
              Player 1
            </label>
            <div className="rounded-lg border border-border/50 bg-muted/30 px-3 py-2.5 text-sm font-medium">
              Jayce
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
              className="text-sm"
              autoFocus
            />
          </div>

          <Button
            type="submit"
            className="w-full font-bold"
            disabled={!name.trim()}
          >
            Let the rivalry begin
          </Button>
        </form>
      </div>
    </div>
  )
}

"use client"

import { Minus, Plus } from "lucide-react"
import { Button } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"

interface ScoreInputProps {
  playerName: string
  score: number
  onScoreChange: (score: number) => void
  colorVar: string
  isWinner: boolean
}

export function ScoreInput({
  playerName,
  score,
  onScoreChange,
  colorVar,
  isWinner,
}: ScoreInputProps) {
  const glowVar =
    colorVar === "--player1" ? "--glow-1" : "--glow-2"

  return (
    <div className="flex flex-col items-center gap-3">
      <span
        className={cn(
          "text-xs font-bold uppercase tracking-[0.2em] transition-colors",
          isWinner
            ? `text-[var(${colorVar})]`
            : "text-muted-foreground"
        )}
      >
        {playerName}
      </span>

      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="icon"
          onClick={() => onScoreChange(Math.max(0, score - 1))}
          disabled={score <= 0}
          className="h-10 w-10 rounded-full border-border/50 transition-all hover:border-border"
        >
          <Minus className="h-4 w-4" />
        </Button>

        <span
          className={cn(
            "w-16 text-center text-5xl font-black tabular-nums transition-all duration-300",
            isWinner
              ? `text-[var(${colorVar})]`
              : "text-foreground"
          )}
          style={
            isWinner
              ? {
                  filter: `drop-shadow(0 0 16px var(${glowVar}))`,
                }
              : undefined
          }
        >
          {score}
        </span>

        <Button
          variant="outline"
          size="icon"
          onClick={() => onScoreChange(Math.min(10, score + 1))}
          disabled={score >= 10}
          className="h-10 w-10 rounded-full border-border/50 transition-all hover:border-border"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {isWinner && (
        <div className="flex items-center gap-1">
          <span className="animate-paw-bounce text-xs">🐾</span>
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--gold)]">
            WINNER
          </span>
          <span
            className="animate-paw-bounce text-xs"
            style={{ animationDelay: "0.3s" }}
          >
            🐾
          </span>
        </div>
      )}
    </div>
  )
}

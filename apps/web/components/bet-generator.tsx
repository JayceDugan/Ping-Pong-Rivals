"use client"

import { useState, useCallback, useRef } from "react"
import { Dices, Check, Pencil } from "lucide-react"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { generateBet } from "@/lib/bets"
import type { Stakes } from "@/lib/types"
import { cn } from "@workspace/ui/lib/utils"

interface BetGeneratorProps {
  onBetSelect: (bet: string, stakes: Stakes) => void
  selectedBet?: string
}

const stakesOptions: { value: Stakes; label: string; emoji: string }[] =
  [
    { value: "low", label: "Chill", emoji: "☕" },
    { value: "medium", label: "Spicy", emoji: "🎯" },
    { value: "spicy", label: "FIRE", emoji: "🌶️" },
  ]

export function BetGenerator({
  onBetSelect,
  selectedBet,
}: BetGeneratorProps) {
  const [stakes, setStakes] = useState<Stakes>("low")
  const [currentBet, setCurrentBet] = useState<string>("")
  const [isSpinning, setIsSpinning] = useState(false)
  const [showCustom, setShowCustom] = useState(false)
  const [customBet, setCustomBet] = useState("")
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(
    null
  )

  const generate = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    setIsSpinning(true)
    setShowCustom(false)

    let count = 0
    const maxCount = 12
    intervalRef.current = setInterval(() => {
      setCurrentBet(generateBet(stakes))
      count++
      if (count >= maxCount) {
        if (intervalRef.current) clearInterval(intervalRef.current)
        setIsSpinning(false)
      }
    }, 80)
  }, [stakes])

  return (
    <div className="space-y-4">
      <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-muted-foreground">
        <span>🎲</span> What&apos;s at stake?
      </h3>

      {/* Stakes selector */}
      <div className="flex gap-2">
        {stakesOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => {
              setStakes(option.value)
              setCurrentBet("")
            }}
            className={cn(
              "flex-1 rounded-xl border-2 px-3 py-2.5 text-center text-sm font-bold transition-all",
              stakes === option.value
                ? "gradient-primary border-transparent text-white shadow-md shadow-primary/20"
                : "border-border/40 bg-card text-muted-foreground hover:border-primary/30 hover:bg-primary/5"
            )}
          >
            {option.emoji} {option.label}
          </button>
        ))}
      </div>

      {/* Bet display */}
      {currentBet && (
        <div
          className={cn(
            "rounded-xl border-2 border-dashed p-4 text-center transition-all",
            isSpinning
              ? "border-primary/30 bg-primary/5"
              : "border-[var(--gold)]/40 bg-[var(--gold)]/5"
          )}
        >
          <p
            className={cn(
              "text-lg font-bold transition-all",
              isSpinning ? "opacity-60" : "opacity-100"
            )}
          >
            {currentBet}
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2">
        <Button
          onClick={generate}
          disabled={isSpinning}
          className={cn(
            "flex-1 gap-2 rounded-xl font-bold",
            !currentBet &&
              "gradient-primary text-white shadow-md shadow-primary/20"
          )}
          variant={currentBet ? "outline" : "default"}
        >
          <Dices className="h-4 w-4" />
          {currentBet ? "Re-roll" : "Generate Bet"}
        </Button>

        {currentBet && !isSpinning && (
          <Button
            onClick={() => onBetSelect(currentBet, stakes)}
            className="gap-2 rounded-xl font-bold gradient-primary text-white shadow-md shadow-primary/20"
          >
            <Check className="h-4 w-4" />
            Lock it in
          </Button>
        )}
      </div>

      {/* Custom bet */}
      <div>
        <button
          onClick={() => setShowCustom(!showCustom)}
          className="flex items-center gap-1.5 text-xs text-muted-foreground/70 transition-colors hover:text-foreground"
        >
          <Pencil className="h-3 w-3" />
          Custom bet
        </button>

        {showCustom && (
          <div className="mt-2 flex gap-2">
            <Input
              value={customBet}
              onChange={(e) => setCustomBet(e.target.value)}
              placeholder="Your custom bet..."
              className="flex-1 rounded-xl text-sm"
            />
            <Button
              size="sm"
              disabled={!customBet.trim()}
              className="rounded-xl"
              onClick={() => {
                onBetSelect(customBet.trim(), stakes)
                setCustomBet("")
                setShowCustom(false)
              }}
            >
              Set
            </Button>
          </div>
        )}
      </div>

      {/* Locked bet indicator */}
      {selectedBet && (
        <div className="flex items-center justify-center gap-2 rounded-xl bg-[var(--gold)]/10 px-4 py-2.5 text-center text-sm">
          <span className="text-xs">🐾</span>
          <span className="font-medium text-[var(--gold)]">
            Bet locked:
          </span>{" "}
          {selectedBet}
        </div>
      )}
    </div>
  )
}

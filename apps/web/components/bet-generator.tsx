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
      <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
        What&apos;s at stake?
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
              "flex-1 rounded-lg border-2 px-3 py-2 text-center text-sm font-bold transition-all",
              stakes === option.value
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:border-primary/50"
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
              ? "border-primary/50 bg-primary/5"
              : "border-[var(--gold)]/50 bg-[var(--gold)]/5"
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
          className="flex-1 gap-2 font-bold"
          variant={currentBet ? "outline" : "default"}
        >
          <Dices className="h-4 w-4" />
          {currentBet ? "Re-roll" : "Generate Bet"}
        </Button>

        {currentBet && !isSpinning && (
          <Button
            onClick={() => onBetSelect(currentBet, stakes)}
            variant="default"
            className="gap-2 font-bold"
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
          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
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
              className="flex-1 text-sm"
            />
            <Button
              size="sm"
              disabled={!customBet.trim()}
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
        <div className="rounded-lg bg-[var(--gold)]/10 px-3 py-2 text-center text-sm">
          <span className="font-medium text-[var(--gold)]">
            Bet locked:
          </span>{" "}
          {selectedBet}
        </div>
      )}
    </div>
  )
}

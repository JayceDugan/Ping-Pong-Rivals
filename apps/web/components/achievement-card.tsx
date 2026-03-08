"use client"

import type { AchievementDef } from "@/lib/achievements"
import { cn } from "@workspace/ui/lib/utils"

interface AchievementCardProps {
  achievement: AchievementDef
  unlocked: boolean
  unlockedBy?: string
}

export function AchievementCard({
  achievement,
  unlocked,
  unlockedBy,
}: AchievementCardProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-xl border p-3.5 transition-all",
        unlocked
          ? "border-[var(--gold)]/25 bg-gradient-to-r from-[var(--gold)]/8 to-transparent"
          : "border-border/20 bg-muted/10 opacity-40"
      )}
    >
      <div
        className={cn(
          "flex h-11 w-11 items-center justify-center rounded-xl text-xl transition-all",
          unlocked
            ? "bg-[var(--gold)]/15 shadow-sm shadow-[var(--gold)]/10"
            : "bg-muted/30 grayscale"
        )}
      >
        {unlocked ? achievement.icon : "🔒"}
      </div>
      <div className="flex-1">
        <p
          className={cn(
            "text-sm font-bold",
            !unlocked && "text-muted-foreground"
          )}
        >
          {achievement.name}
        </p>
        <p className="text-xs text-muted-foreground/70">
          {achievement.description}
        </p>
        {unlocked && unlockedBy && (
          <p className="mt-0.5 flex items-center gap-1 text-xs font-medium text-[var(--gold)]">
            <span className="text-[10px]">🐾</span> {unlockedBy}
          </p>
        )}
      </div>
    </div>
  )
}

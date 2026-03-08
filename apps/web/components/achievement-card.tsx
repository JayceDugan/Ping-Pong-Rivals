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
        "flex items-center gap-3 rounded-xl border p-3 transition-all",
        unlocked
          ? "border-[var(--gold)]/30 bg-[var(--gold)]/5"
          : "border-border/30 bg-muted/20 opacity-40"
      )}
    >
      <div
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-lg text-xl",
          unlocked ? "bg-[var(--gold)]/10" : "bg-muted/50 grayscale"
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
        <p className="text-xs text-muted-foreground">
          {achievement.description}
        </p>
        {unlocked && unlockedBy && (
          <p className="mt-0.5 text-xs font-medium text-[var(--gold)]">
            Unlocked by {unlockedBy}
          </p>
        )}
      </div>
    </div>
  )
}

"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Swords, BarChart3, Clock } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"
import { useGame } from "@/components/game-provider"

const links = [
  { href: "/", label: "Rivals", icon: Home },
  { href: "/play", label: "Play", icon: Swords },
  { href: "/stats", label: "Stats", icon: BarChart3 },
  { href: "/history", label: "History", icon: Clock },
]

export function Nav() {
  const pathname = usePathname()
  const { state, loaded } = useGame()

  if (!loaded || !state.setupComplete) return null

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-md items-center justify-around py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1.5 text-xs transition-colors",
                active
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon
                className={cn("h-5 w-5", active && "text-primary")}
                strokeWidth={active ? 2.5 : 2}
              />
              <span
                className={cn(
                  "font-medium",
                  active && "font-bold"
                )}
              >
                {label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

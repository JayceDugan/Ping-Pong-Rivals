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
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border/30 bg-card/80 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-md items-center justify-around py-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "relative flex flex-col items-center gap-0.5 rounded-xl px-4 py-1.5 text-xs transition-all",
                active
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {active && (
                <div className="absolute inset-0 rounded-xl bg-primary/8" />
              )}
              <Icon
                className={cn(
                  "relative h-5 w-5",
                  active && "text-primary"
                )}
                strokeWidth={active ? 2.5 : 1.8}
              />
              <span
                className={cn(
                  "relative text-[10px]",
                  active ? "font-bold" : "font-medium"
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

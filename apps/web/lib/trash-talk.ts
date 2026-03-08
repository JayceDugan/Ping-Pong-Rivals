import type { Match, PlayerId } from "./types"
import { getPlayerStats, getCurrentStreak } from "./stats"

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]!
}

function fill(
  template: string,
  vars: Record<string, string | number>
): string {
  let result = template
  for (const [key, value] of Object.entries(vars)) {
    result = result.replaceAll(`{${key}}`, String(value))
  }
  return result
}

const noMatchTalk = [
  "The table is set. The rivalry awaits. Who serves first?",
  "No matches yet? This table isn't going to play itself.",
  "Two paddles, one table, zero excuses. Let's go.",
  "The cat is judging you both for not playing yet.",
  "Even the cat is bored. Start a match already!",
]

const evenTalk = [
  "Dead even. Someone needs to grow a spine and pull ahead.",
  "Perfectly balanced. Boringly balanced. Fix it.",
  "All square. This rivalry needs a plot twist.",
  "Tied up. The table demands a tiebreaker.",
  "The cat is yawning. This needs drama — break the tie!",
  "Purrfectly tied. The cat demands a deciding match.",
]

const closeTalk = [
  "It's neck and neck! One match changes everything.",
  "Too close to call. The pressure is ON.",
  "{trailer} is breathing down {leader}'s neck.",
  "This rivalry is razor thin. Next match is everything.",
  "The cat is on the edge of its seat. Who takes the lead?",
  "{trailer} is stalking {leader} like a cat with a laser pointer.",
]

const dominantTalk = [
  "{leader} is running the table. {trailer}, what happened?",
  "Is this even a rivalry? {leader} owns this table.",
  "{trailer} is basically a ball machine at this point.",
  "All hail {leader}. {trailer} can only watch and learn.",
  "{leader} didn't come to play — they came to dominate.",
  "{leader} is the top cat. {trailer} is still chasing yarn.",
  "Even the cat feels bad for {trailer} at this point.",
  "{leader} plays like a cat — swift, ruthless, no mercy.",
]

const streakTalk = [
  "{name} is on a {count}-game tear! Somebody stop them!",
  "{count} in a row. {name} is unconscious right now.",
  "The streak is at {count}. This is getting embarrassing.",
  "{name} won {count} straight. The other one? In shambles.",
  "{name} has landed on their feet {count} times in a row. Cat-like reflexes!",
]

const revengePrompts = [
  "{loser}, you're really going to let that slide?",
  "That loss has to sting. Revenge match. NOW.",
  "{loser} got absolutely cooked. Rematch incoming?",
  "You can't end the night like that, {loser}. Run it back.",
  "The cat believes in you, {loser}. Get back in there!",
]

export function getTrashTalk(
  matches: Match[],
  p1Name: string,
  p2Name: string,
  p1Id: PlayerId = "player1",
  p2Id: PlayerId = "player2"
): string {
  if (matches.length === 0) return pick(noMatchTalk)

  const p1Stats = getPlayerStats(matches, p1Id)
  const p2Stats = getPlayerStats(matches, p2Id)
  const streakInfo = getCurrentStreak(matches)

  const leader = p1Stats.wins >= p2Stats.wins ? p1Name : p2Name
  const trailer = p1Stats.wins >= p2Stats.wins ? p2Name : p1Name
  const streakName =
    streakInfo.playerId === p1Id
      ? p1Name
      : streakInfo.playerId === p2Id
        ? p2Name
        : null

  if (streakName && streakInfo.count >= 3) {
    return fill(pick(streakTalk), {
      name: streakName,
      count: streakInfo.count,
    })
  }

  if (p1Stats.wins === p2Stats.wins) {
    return pick(evenTalk)
  }

  const isClose = Math.abs(p1Stats.wins - p2Stats.wins) <= 2
  if (isClose) {
    return fill(pick(closeTalk), { leader, trailer })
  }

  return fill(pick(dominantTalk), { leader, trailer })
}

export function getRevengePrompt(loserName: string): string {
  return fill(pick(revengePrompts), { loser: loserName })
}

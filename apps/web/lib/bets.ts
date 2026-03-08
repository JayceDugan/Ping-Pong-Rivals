import type { Stakes } from "./types"

const bets: Record<Stakes, string[]> = {
  low: [
    "Loser makes winner a cuppa",
    "Loser does the washing up tonight",
    "Winner picks what to watch",
    "Loser gives a 5-min shoulder rub",
    "Winner picks the takeaway",
    "Loser sends a 'you're amazing' text",
    "Winner gets the good spot on the couch",
    "Loser makes breakfast tomorrow",
    "Winner gets first shower",
    "Loser gives 3 genuine compliments",
    "Winner controls the playlist all evening",
    "Loser fetches snacks for the next hour",
  ],
  medium: [
    "Loser cooks winner's favorite meal",
    "Winner gets breakfast in bed this weekend",
    "Loser handles all chores today",
    "Winner picks the weekend activity",
    "Loser writes a heartfelt love note",
    "Winner gets a 30-minute massage",
    "Loser posts about winner on socials",
    "Winner picks movie night AND snacks",
    "Loser plans the next date night",
    "Winner gets a day off from cooking",
    "Loser has to learn winner's favorite song",
    "Winner gets to pick a new home decor item",
  ],
  spicy: [
    "Loser plans a full surprise date night",
    "Winner gets Maccas chicken & cheese delivered to couch",
    "Loser finishes that DIY project they've been avoiding",
    "Loser does a TikTok dance of winner's choosing",
    "Winner gets to redecorate one shelf or corner",
    "Loser wears 'I lost at ping pong' sign for an hour",
    "Winner gets breakfast in bed for a WHOLE WEEK",
    "Loser has to serenade the winner",
    "Winner gets a full at-home spa treatment",
    "Loser tells the story of defeat to friends (dramatically)",
    "Winner picks the next holiday destination activity",
    "Loser does winner's least favorite chore for a week",
  ],
}

export function generateBet(stakes: Stakes): string {
  const options = bets[stakes]
  if (!options || options.length === 0) return "No bet available"
  const index = Math.floor(Math.random() * options.length)
  return options[index] ?? "No bet available"
}

export function getAllBets(stakes: Stakes): string[] {
  return bets[stakes] ?? []
}

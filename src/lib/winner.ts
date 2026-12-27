import type { Day } from '../config/days'
import { QUESTIONS, splitAnswer, type Results } from '../config/questions'
import type { DayVote } from '../data/store'

/**
 * Gagnant d'une case d'après les votes : la réponse qui a le plus de voix.
 * En cas d'égalité, le vote de Johanna départage ; s'il ne suffit pas, l'ordre des réponses.
 */
export function computeWinner(day: Day, votes: DayVote[], results: Results): string | undefined {
  const counts = new Map<string, number>()
  for (const vote of votes) for (const id of splitAnswer(vote.answer)) counts.set(id, (counts.get(id) ?? 0) + 1)
  if (counts.size === 0) return undefined
  const max = Math.max(...counts.values())
  const tied = [...counts].filter(([, n]) => n === max).map(([id]) => id)
  if (tied.length === 1) return tied[0]
  const johanna = splitAnswer(votes.find((v) => v.participantId === 'johanna')?.answer)
  const pool = tied.some((id) => johanna.includes(id)) ? tied.filter((id) => johanna.includes(id)) : tied
  const order = (QUESTIONS[day](results)?.options ?? []).map((o) => o.id)
  const rank = (id: string) => (order.includes(id) ? order.indexOf(id) : order.length)
  return [...pool].sort((a, b) => rank(a) - rank(b))[0]
}

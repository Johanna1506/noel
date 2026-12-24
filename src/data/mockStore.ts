import { DAYS, dayState, openDay, type Day } from '../config/days'
import { PARTICIPANTS, type Participant } from '../config/participants'
import type { Results } from '../config/questions'
import { now } from '../lib/clock'
import type { VoteStore, Votes } from './store'

/** Mêmes codes que dans supabase/schema.sql. */
export const MOCK_TOKENS: Record<string, string> = {
  '7z8g2bbowo': 'jose',
  cgx67b0tbg: 'nathalie',
  ki6c8fckem: 'jonathan',
  jeqv5t7yyo: 'hui',
  '0dtqs4u5mp': 'rose',
  pzb0mpzi6v: 'johanna',
}

/** Gagnants fictifs, révélés au fil des jours simulés. */
const MOCK_RESULTS: Results = {
  1: '23-24-janv',
  2: 'spa',
  3: 'espagne',
  4: 'hondarribia',
  5: 'pintxos',
  6: 'maison',
  7: 'rose',
  8: 'pili-pili',
  9: 'jonathan',
}

const key = (token: string) => `noel-votes-${token}`

function read(token: string): Votes {
  try {
    return JSON.parse(localStorage.getItem(key(token)) ?? '{}') as Votes
  } catch {
    return {}
  }
}

export const mockStore: VoteStore = {
  async whoAmI(token) {
    const id = MOCK_TOKENS[token]
    return PARTICIPANTS.find((p: Participant) => p.id === id) ?? null
  },

  async myVotes(token) {
    return read(token)
  },

  async castVote(token, day, answer) {
    if (!MOCK_TOKENS[token]) throw new Error('Participant inconnu')
    if (dayState(day, now()) !== 'open') throw new Error('Case fermée')
    const votes = { ...read(token), [day]: answer }
    try {
      localStorage.setItem(key(token), JSON.stringify(votes))
    } catch {
      throw new Error('Stockage indisponible')
    }
  },

  async results() {
    const current = openDay(now())
    const known: Results = {}
    for (const day of DAYS) {
      const shown = current ? day < current : dayState(day, now()) === 'past'
      if (shown && MOCK_RESULTS[day]) known[day as Day] = MOCK_RESULTS[day]
    }
    return known
  },
}

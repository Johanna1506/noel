import type { Day } from '../config/days'
import type { Participant } from '../config/participants'
import type { Results } from '../config/questions'
import { mockStore } from './mockStore'
import { supabaseStore } from './supabaseStore'

export type Votes = Partial<Record<Day, string>>

/** Le vote d'une personne pour une case passée. */
export type DayVote = { participantId: string; answer: string }

export interface VoteStore {
  /** Le participant qui correspond au code de son QR code, ou null. */
  whoAmI(token: string): Promise<Participant | null>
  /** Les réponses de ce participant, et seulement les siennes. */
  myVotes(token: string): Promise<Votes>
  /** Enregistre ou remplace le vote du jour. Refusé si la case n'est pas ouverte. */
  castVote(token: string, day: Day, answer: string): Promise<void>
  /** Le gagnant de chaque case passée, calculé d'après les votes (ou saisi par Johanna dans `results`). */
  results(token: string): Promise<Results>
  /** Qui a voté quoi, seulement pour une case fermée. */
  dayVotes(token: string, day: Day): Promise<DayVote[]>
}

/**
 * En ligne : toujours Supabase.
 * En local : le stockage de test quand on simule une date (`?now=…`) ou si le .env n'a pas les clés Supabase,
 * sinon Supabase (pratique pour vérifier que la connexion marche).
 */
const simulated = import.meta.env.DEV && new URLSearchParams(window.location.search).has('now')
const configured = Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY)

export const store: VoteStore = import.meta.env.DEV && (simulated || !configured) ? mockStore : supabaseStore

import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { isDay } from '../config/days'
import { PARTICIPANTS } from '../config/participants'
import type { Results } from '../config/questions'
import type { VoteStore, Votes } from './store'

let client: SupabaseClient | null = null

function db(): SupabaseClient {
  client ??= createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY)
  return client
}

type DayRow = { day: number; answer: string }

function byDay(rows: DayRow[] | null): Partial<Record<number, string>> {
  const out: Partial<Record<number, string>> = {}
  for (const row of rows ?? []) if (isDay(row.day)) out[row.day] = row.answer
  return out
}

export const supabaseStore: VoteStore = {
  async whoAmI(token) {
    const { data, error } = await db().rpc('who_am_i', { p_token: token })
    if (error) throw error
    const row = (data as { participant_id: string }[] | null)?.[0]
    return PARTICIPANTS.find((p) => p.id === row?.participant_id) ?? null
  },

  async myVotes(token) {
    const { data, error } = await db().rpc('my_votes', { p_token: token })
    if (error) throw error
    return byDay(data as DayRow[] | null) as Votes
  },

  async castVote(token, day, answer) {
    const { error } = await db().rpc('cast_vote', { p_token: token, p_day: day, p_answer: answer })
    if (error) throw error
  },

  async results() {
    const { data, error } = await db().from('results').select('day, answer')
    if (error) throw error
    return byDay(data as DayRow[] | null) as Results
  },
}

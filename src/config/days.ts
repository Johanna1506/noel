import type { Lang } from './participants'

export const DAYS = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const
export type Day = (typeof DAYS)[number]

const FIRST_DAY = Date.UTC(2026, 11, 25)
const MS_PER_DAY = 86_400_000
const TIME_ZONE = 'Europe/Paris'
/** Le dernier jour, les votes ferment à midi (sans que ce soit affiché). */
const LAST_DAY_CLOSING_HOUR = 12

export type DayState = 'past' | 'open' | 'future'

export function isDay(n: number): n is Day {
  return (DAYS as readonly number[]).includes(n)
}

/** Date calendaire (UTC minuit) d'une case. */
function dayDate(day: Day): Date {
  return new Date(FIRST_DAY + (day - 1) * MS_PER_DAY)
}

export function dayNumber(day: Day): number {
  return dayDate(day).getUTCDate()
}

export function dayLabel(day: Day, lang: Lang): string {
  const date = dayDate(day)
  if (lang === 'fr') {
    const d = date.getUTCDate()
    return `${d === 1 ? '1er' : d}\u00a0${monthLabel(day, lang)}`
  }
  return `${monthLabel(day, lang)} ${date.getUTCDate()}`
}

export function monthLabel(day: Day, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { month: 'long', timeZone: 'UTC' }).format(dayDate(day))
}

function parisClock(now: Date): { dayIndex: number; hour: number } {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now)
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value)
  const utcMidnight = Date.UTC(get('year'), get('month') - 1, get('day'))
  return { dayIndex: Math.round((utcMidnight - FIRST_DAY) / MS_PER_DAY) + 1, hour: get('hour') }
}

export function dayState(day: Day, now: Date): DayState {
  const { dayIndex, hour } = parisClock(now)
  if (day < dayIndex) return 'past'
  if (day > dayIndex) return 'future'
  if (day === 9 && hour >= LAST_DAY_CLOSING_HOUR) return 'past'
  return 'open'
}

export function openDay(now: Date): Day | null {
  return DAYS.find((d) => dayState(d, now) === 'open') ?? null
}

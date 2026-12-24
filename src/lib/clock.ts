/**
 * Heure courante. En développement, `?now=2026-12-27T10:00` simule une date (heure de Paris).
 */
export function now(): Date {
  if (import.meta.env.DEV) {
    const forced = new URLSearchParams(window.location.search).get('now')
    if (forced) {
      const date = new Date(/[zZ]|[+-]\d\d:\d\d$/.test(forced) ? forced : `${forced}+01:00`)
      if (!Number.isNaN(date.getTime())) return date
    }
  }
  return new Date()
}

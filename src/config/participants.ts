export type Lang = 'fr' | 'en'

export type Participant = { id: string; name: string; lang: Lang }

export const PARTICIPANTS: Participant[] = [
  { id: 'jose', name: 'José', lang: 'fr' },
  { id: 'nathalie', name: 'Nathalie', lang: 'fr' },
  { id: 'jonathan', name: 'Jonathan', lang: 'fr' },
  { id: 'hui', name: 'Hui', lang: 'en' },
  { id: 'rose', name: 'Rose', lang: 'fr' },
  { id: 'johanna', name: 'Johanna', lang: 'fr' },
]

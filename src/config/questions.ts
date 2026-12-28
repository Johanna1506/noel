import type { ArtId } from '../art/options'
import type { Day } from './days'
import type { Lang } from './participants'
import { PARTICIPANTS } from './participants'

export type Text = Record<Lang, string>
export type Option = {
  id: string
  label: Text
  /** Petite phrase sous le libellé. */
  caption?: Text
  /** Deuxième petite ligne, par exemple la durée de route. */
  detail?: Text
  art?: ArtId
  /** Texte affiché dans « Résultat d'hier », si différent du libellé. */
  result?: Text
}
export type Question = {
  title: Text
  /** Remplace la phrase « Choisis une seule réponse… ». */
  help?: Text
  options: Option[]
  /** Visages en grille (cases 7 et 9) plutôt qu'une liste. */
  faces?: boolean
  /** Illustration posée sur chaque visage. */
  overlay?: ArtId
  /** Taille des illustrations, en pixels. Par défaut, selon le nombre de réponses. */
  artSize?: number
  /** Plusieurs réponses possibles (case 1 : toutes les dates où l'on est dispo). */
  multiple?: boolean
  /** Api et sa bulle (case 7). Dans `picked`, {name} est remplacé par la personne choisie. */
  api?: { idle: Text; picked: Text }
}
export type Results = Partial<Record<Day, string>>

const nbsp = '\u00a0'

const t = (fr: string, en: string): Text => ({ fr, en })

const people: Option[] = PARTICIPANTS.map((p) => ({
  id: p.id,
  label: t(p.name, p.name),
  art: `face-${p.id}` as ArtId,
}))

type Place = Option & { moods: string[] }

/** Villes de la case 4, avec les ambiances de la case 2 où elles sont proposées. */
const PLACES: Record<string, Place[]> = {
  espagne: [
    { id: 'hondarribia', label: t('Hondarribia', 'Hondarribia'), caption: t('Maisons colorées, juste après la frontière', 'Colourful houses just over the border'), detail: t(`À 2${nbsp}h${nbsp}25 de Bordeaux en voiture`, '2 hr 25 min drive from Bordeaux'), art: 'hondarribia', moods: ['nature', 'mer', 'spa'] },
    { id: 'haro', label: t('Haro', 'Haro'), caption: t('Le pays du vin de la Rioja', 'Rioja wine country'), detail: t(`À 4${nbsp}h${nbsp}10 de Bordeaux en voiture`, '4 hr 10 min drive from Bordeaux'), art: 'haro', moods: ['nature', 'spa', 'culture'] },
    { id: 'baztan', label: t('Vallée du Baztán', 'Baztán Valley'), caption: t('Forêts, cascades et grotte des sorcières', "Forests, waterfalls and the witches' cave"), detail: t(`À 2${nbsp}h${nbsp}55 de Bordeaux en voiture`, '2 hr 55 min drive from Bordeaux'), art: 'baztan', moods: ['nature'] },
    { id: 'jaca', label: t('Jaca', 'Jaca'), caption: t('Montagnes, neige et monastère sous la roche', 'Mountains, snow and a monastery under the rock'), detail: t(`À 4${nbsp}h de Bordeaux en voiture`, '4 hr drive from Bordeaux'), art: 'jaca', moods: ['nature'] },
    { id: 'burgos', label: t('Burgos', 'Burgos'), caption: t('Une cathédrale qui en jette', 'A cathedral that steals the show'), art: 'burgos', moods: ['spa', 'culture'] },
    { id: 'bilbao', label: t('Bilbao', 'Bilbao'), caption: t('Le Guggenheim et les pintxos', 'The Guggenheim and pintxos'), art: 'bilbao', moods: ['mer', 'spa', 'culture'] },
  ],
  france: [
    { id: 'saint-jean-de-luz', label: t('Saint-Jean-de-Luz', 'Saint-Jean-de-Luz'), caption: t('Grande plage et port de pêche', 'Big beach and fishing port'), art: 'paysbasque', moods: ['nature', 'mer', 'spa'] },
    { id: 'toulouse', label: t('Toulouse', 'Toulouse'), caption: t('La ville rose et le canal du Midi', 'The Pink City and the Canal du Midi'), art: 'toulouse', moods: ['spa', 'culture'] },
    { id: 'la-rochelle', label: t('La Rochelle', 'La Rochelle'), caption: t('Le Vieux-Port et ses trois tours', 'The Old Port and its three towers'), art: 'larochelle', moods: ['mer', 'spa', 'culture'] },
  ],
}

/** Programme de la case 5, selon la ville gagnante de la case 4. */
const PROGRAMME: Record<string, Option[]> = {
  'saint-jean-de-luz': [
    { id: 'thalasso', label: t('Thalasso', 'Thalasso spa'), caption: t("Bulles, jets et vue sur l'océan", 'Bubbles, jets and an ocean view'), art: 'spa' },
    { id: 'pelote', label: t('Initiation à la pelote', 'Pelota for beginners'), caption: t('On enfile la chistera et on tente', 'Strap on a chistera and give it a go'), art: 'pelote' },
    { id: 'sare-espelette', label: t("Villages de Sare et d'Espelette", 'Sare and Espelette villages'), caption: t('Maisons blanches et piments rouges', 'White houses and red peppers'), art: 'piments' },
  ],
  toulouse: [
    { id: 'cite-espace', label: t("Cité de l'espace", "Cité de l'espace"), caption: t('Trois, deux, un… décollage', 'A space park: three, two, one… lift-off'), art: 'occitanie' },
    { id: 'canal-du-midi', label: t('Balade le long du canal du Midi', 'Stroll along the Canal du Midi'), caption: t('Péniches et platanes', 'Barges and plane trees'), art: 'canal' },
    { id: 'vieux-toulouse', label: t('Vieux Toulouse', 'Old Toulouse'), caption: t('Briques roses et cassoulet', 'Pink bricks and cassoulet'), art: 'toulouse' },
  ],
  'la-rochelle': [
    { id: 'vieux-port', label: t('Tours du Vieux-Port', 'Old Port towers'), caption: t('On grimpe et on admire le port', 'Climb up and enjoy the view'), art: 'larochelle' },
    { id: 'ile-de-re', label: t("L'île de Ré à vélo", 'Île de Ré by bike'), caption: t('On pédale entre marais et plages', 'Pedalling between salt marshes and beaches'), art: 'velo' },
    { id: 'huitres', label: t("Dégustation d'huîtres", 'Oyster tasting'), caption: t('Avec un filet de citron', 'With a squeeze of lemon'), art: 'huitre' },
  ],
  hondarribia: [
    { id: 'remparts', label: t('Vieille ville et remparts', 'Old town and ramparts'), caption: t('On joue les chevaliers', 'Playing knights for a day'), art: 'remparts' },
    { id: 'pintxos', label: t('Pintxos dans la Marina', 'Pintxos in the Marina'), caption: t('Un pintxo, deux pintxos, trois…', 'One pintxo, two pintxos, three…'), art: 'pintxo' },
    { id: 'jaizkibel', label: t('Rando au Jaizkibel', 'Hike up Jaizkibel'), caption: t("La mer d'un côté, la montagne de l'autre", 'Sea on one side, mountains on the other'), art: 'rando' },
  ],
  haro: [
    { id: 'bodegas', label: t('Bodegas du quartier de la gare', 'Bodegas in the station district'), caption: t('Des caves à deux pas les unes des autres', 'Wine cellars side by side'), art: 'haro' },
    { id: 'vivanco', label: t('Musée du vin Vivanco', 'Vivanco wine museum'), caption: t('Et sa collection de tire-bouchons', 'Complete with a corkscrew collection'), art: 'tirebouchon' },
    { id: 'villages-rioja', label: t('Villages de la Rioja', 'Rioja villages'), caption: t('Des vignes à perte de vue', 'Vineyards as far as the eye can see'), art: 'vigne' },
  ],
  burgos: [
    { id: 'cathedrale', label: t('La cathédrale', 'The cathedral'), caption: t('On lève la tête, très haut', 'Look up, way up'), art: 'burgos' },
    { id: 'atapuerca', label: t("Musée de l'Évolution humaine", 'Museum of Human Evolution'), caption: t('Atapuerca et nos très lointains ancêtres', 'Atapuerca and our very distant ancestors'), art: 'fossile' },
    { id: 'morcilla', label: t('Tapas de morcilla', 'Morcilla tapas'), caption: t('Le boudin noir façon Burgos', 'Burgos-style black pudding'), art: 'morcilla' },
  ],
  bilbao: [
    { id: 'guggenheim', label: t('Le Guggenheim', 'The Guggenheim'), caption: t('Et Puppy, le chien géant en fleurs', 'And Puppy, the giant flower dog'), art: 'bilbao' },
    { id: 'pont-biscaye', label: t('Le pont de Biscaye', 'Vizcaya Bridge'), caption: t('On traverse la rivière en nacelle', 'Cross the river in a hanging gondola'), art: 'pont' },
    { id: 'gaztelugatxe', label: t('San Juan de Gaztelugatxe', 'San Juan de Gaztelugatxe'), caption: t("241 marches jusqu'à la chapelle", '241 steps up to the chapel'), art: 'gaztelugatxe' },
  ],
}

/**
 * Une fonction par case. Elle reçoit les résultats déjà connus
 * et renvoie null si un résultat nécessaire n'est pas encore saisi.
 */
export const QUESTIONS: Record<Day, (r: Results) => Question | null> = {
  1: () => ({
    title: t(`Sors ton agenda${nbsp}: on part quand${nbsp}?`, 'Grab your calendar: when are we going?'),
    help: t('Coche toutes les dates où tu es dispo.', "Tick every date you're free."),
    multiple: true,
    artSize: 56,
    options: [
      { id: '16-17-janv', label: t(`16-17${nbsp}janvier`, 'January 16-17'), caption: t(`Encore une part de galette${nbsp}?`, 'Another slice of king cake?'), art: 'crown', result: t(`le week-end du 16-17${nbsp}janvier`, 'the weekend of January 16-17') },
      { id: '23-24-janv', label: t(`23-24${nbsp}janvier`, 'January 23-24'), caption: t('Bonnet et écharpe de rigueur', 'Hat and scarf required'), art: 'snowflake', result: t(`le week-end du 23-24${nbsp}janvier`, 'the weekend of January 23-24') },
      { id: '30-31-janv', label: t(`30-31${nbsp}janvier`, 'January 30-31'), caption: t('On finit janvier en beauté', 'Ending January in style'), art: 'star', result: t(`le week-end du 30-31${nbsp}janvier`, 'the weekend of January 30-31') },
      { id: '20-21-mars', label: t(`20-21${nbsp}mars`, 'March 20-21'), caption: t('Le printemps pointe son nez', 'Spring is just around the corner'), art: 'flower', result: t(`le week-end du 20-21${nbsp}mars`, 'the weekend of March 20-21') },
    ],
  }),

  2: () => ({
    title: t(`On part en mode quoi${nbsp}?`, "What's the vibe for this trip?"),
    options: [
      { id: 'spa', label: t('Spa et détente', 'Spa and relaxation'), caption: t('Peignoir et chaussons', 'Bathrobe and slippers'), art: 'spa' },
      { id: 'nature', label: t('Nature et grands espaces', 'Nature and wide open spaces'), caption: t('Rando et grand air', 'Hiking and fresh air'), art: 'nature' },
      { id: 'culture', label: t('Villes et culture', 'Cities and culture'), caption: t('Musées et vieilles pierres', 'Museums and old stones'), art: 'culture' },
      { id: 'mer', label: t('Mer et soleil', 'Sea and sun'), caption: t('Embruns et balades sur la plage', 'Sea spray and beach walks'), art: 'mer' },
    ],
  }),

  3: () => ({
    title: t(`On passe la frontière ou pas${nbsp}?`, 'Do we cross the border or not?'),
    options: [
      { id: 'france', label: t('France', 'France'), caption: t('Fromage, baguette et béret', 'Cheese, baguette and beret'), art: 'france', result: t('la France', 'France') },
      { id: 'espagne', label: t('Espagne', 'Spain'), caption: t('Flamenco, churros et tapas', 'Flamenco, churros and tapas'), art: 'espagne', result: t("l'Espagne", 'Spain') },
    ],
  }),

  4: () => ({
    title: t(`Qui sera la nounou officielle d'Api${nbsp}?`, "Who'll be Api's official nanny?"),
    faces: true,
    api: {
      idle: t(`Wouf${nbsp}!`, 'Woof!'),
      picked: t(`{name}${nbsp}? Wouf wouf, j’adore${nbsp}!`, '{name}? Woof woof, I love it!'),
    },
    options: people,
  }),

  5: (r) => {
    const mood = r[2]
    const country = r[3]
    if (!mood || !country || !PLACES[country]) return null
    const options = PLACES[country].filter((p) => p.moods.includes(mood)).map(({ moods: _, ...o }) => o)
    if (country === 'espagne') return { title: t(`¡Olé${nbsp}! Mais quelle ville${nbsp}?`, '¡Olé! But which city?'), options }
    return {
      title: t(
        `Quel coin de France aura la chance de nous accueillir${nbsp}?`,
        'Which part of France gets lucky enough to host us?',
      ),
      options,
    }
  },

  6: () => ({
    title: t(`Où est-ce qu'on va ronfler${nbsp}?`, 'Where are we going to snore?'),
    help: t('Choisis une seule réponse. Partout, Api est la bienvenue.', 'Pick one answer. Api is welcome everywhere.'),
    options: [
      { id: 'maison', label: t('Maison ou gîte', 'House or cottage'), caption: t('Chacun sa chambre, tous au salon', 'Our own rooms, one big living room'), art: 'maison' },
      { id: 'hotel', label: t('Hôtel', 'Hotel'), caption: t('Ding, le petit-déj est servi', 'Ding! Breakfast is served'), art: 'hotel' },
      { id: 'chambre-hotes', label: t("Chambre d'hôtes", 'Bed and breakfast'), caption: t('Confitures maison et papotage', 'Homemade jam and a good chat'), art: 'chambrehotes' },
      { id: 'insolite', label: t('Logement insolite', 'Unusual stay'), caption: t('Moins confort mais plus inspirant', 'Less comfy but more inspiring'), art: 'insolite' },
    ],
  }),

  7: (r) => {
    const options = r[5] ? PROGRAMME[r[5]] : undefined
    if (!options) return null
    return { title: t(`Et samedi, c'est quoi le programme${nbsp}?`, "So what's the plan for Saturday?"), options }
  },

  8: () => ({
    title: t(`Quel jeu va déclencher la première dispute${nbsp}?`, 'Which game will start the first argument?'),
    options: [
      { id: 'mouton-mouton', label: t('Mouton Mouton', 'Mouton Mouton'), caption: t('Pensez pareil, gagnez ensemble', 'Think alike, win together'), art: 'mouton' },
      { id: 'pili-pili', label: t('Pili Pili', 'Pili Pili'), caption: t('Un jeu de plis bien pimenté', 'A spicy trick-taking game'), art: 'pilipili' },
      { id: 'fachorama', label: t('Fachorama', 'Fachorama'), caption: t('Un 7 familles… de fachos', 'Happy Families… with fascists'), art: 'fachorama' },
      { id: 'pifo', label: t('Pifo', 'Pifo'), caption: t('Géographie au pifomètre et bluff', 'Geography guesswork and bluffing'), art: 'pifo' },
    ],
  }),

  9: () => ({
    title: t(`Qui sera DJ pendant le trajet${nbsp}?`, "Who'll be DJ for the drive?"),
    faces: true,
    overlay: 'headphones',
    options: people,
  }),
}

/** Une réponse à choix multiple est enregistrée comme « id1,id2 ». */
export const splitAnswer = (answer: string | undefined): string[] => (answer ? answer.split(',').filter(Boolean) : [])

/** Libellés des réponses choisies, dans l'ordre des options : « a, b et c ». */
export function answerLabels(day: Day, results: Results, answer: string, lang: Lang): string | null {
  const ids = splitAnswer(answer)
  const labels = (QUESTIONS[day](results)?.options ?? []).filter((o) => ids.includes(o.id)).map((o) => o.label[lang])
  return labels.length === 0 ? null : listText(labels, lang)
}

/** « a, b et c » (ou « a, b and c »). */
export function listText(items: string[], lang: Lang): string {
  if (items.length <= 1) return items[0] ?? ''
  return `${items.slice(0, -1).join(', ')}${lang === 'fr' ? ' et ' : ' and '}${items[items.length - 1]}`
}

export function resultText(day: Day, results: Results, lang: Lang): string | null {
  const id = results[day]
  if (!id) return null
  const option = QUESTIONS[day](results)?.options.find((o) => o.id === id)
  if (!option) return null
  return (option.result ?? option.label)[lang]
}

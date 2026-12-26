import { ART } from '../art/cases'
import { DAYS, dayLabel, dayNumber, dayState, type Day } from '../config/days'
import type { Participant } from '../config/participants'
import type { Votes } from '../data/store'
import { STRINGS } from '../i18n'
import { href } from '../lib/route'
import { ArrowIcon, CheckIcon, LockIcon } from './Icons'
import styles from './Calendar.module.css'

const FRAME = { w: 390, h: 648 }
const pct = (value: number, total: number) => `${(value / total) * 100}%`

/** Position des pastilles quand elles ne sont pas centrées en bas de la case (pour ne pas cacher le numéro). */
const PILL_AT: Partial<Record<number, { left?: number; top: number }>> = {
  26: { left: 18, top: 84 },
  29: { left: 14, top: 14 },
  31: { top: 14 },
}

type Props = { participant: Participant; votes: Votes; now: Date }

export function Calendar({ participant, votes, now }: Props) {
  const t = STRINGS[participant.lang]
  return (
    <main>
      <header className={styles.header}>
        <p className={styles.hello}>
          {t.hello} <strong>{participant.name}</strong>
        </p>
        <h1 className={styles.title}>{t.calendarTitle}</h1>
        <p className={styles.intro}>{t.calendarIntro}</p>
      </header>
      <div className={styles.mosaic}>
        {DAYS.map((day) => (
          <Cell key={day} day={day} participant={participant} voted={Boolean(votes[day])} now={now} />
        ))}
      </div>
    </main>
  )
}

function Cell({ day, participant, voted, now }: { day: Day; participant: Participant; voted: boolean; now: Date }) {
  const t = STRINGS[participant.lang]
  const n = dayNumber(day)
  const art = ART[n]
  const state = dayState(day, now)
  const label = dayLabel(day, participant.lang)
  const { Motif } = art

  const position = {
    left: pct(art.cell.x, FRAME.w),
    top: pct(art.cell.y, FRAME.h),
    width: pct(art.cell.w, FRAME.w),
    height: pct(art.cell.h, FRAME.h),
  }

  const picture = (
    <svg aria-hidden="true" className={styles.art} viewBox={`0 0 ${art.cell.w} ${art.cell.h}`}>
      <defs>
        <linearGradient id={`cal-bg${n}`} x1={art.bg.x1} y1={art.bg.y1} x2={art.bg.x2} y2={art.bg.y2}>
          {art.bg.stops.map(([offset, color]) => (
            <stop key={offset} offset={offset} stopColor={color} />
          ))}
        </linearGradient>
      </defs>
      <rect width={art.cell.w} height={art.cell.h} fill={`url(#cal-bg${n})`} />
      <Motif p="cal-" num />
    </svg>
  )

  const at = PILL_AT[n]
  const pillClass = at ? (at.left === undefined ? styles.pillTop : '') : styles.pillBottom
  const pillStyle = at
    ? { top: pct(at.top, art.cell.h), ...(at.left === undefined ? {} : { left: pct(at.left, art.cell.w) }) }
    : undefined

  const donePill = (text: string, withCheck: boolean) => (
    <>
      <div aria-hidden="true" className={styles.overlay} />
      <span className={`${styles.pill} ${pillClass} ${styles.done}`} style={pillStyle}>
        {withCheck && <CheckIcon />}
        {text}
      </span>
    </>
  )

  // Une case passée mène aux votes de chacun.
  if (state === 'past') {
    return (
      <a className={styles.cell} style={position} href={href({ name: 'votes', day })} aria-label={t.ariaVotes(label)}>
        {picture}
        <div aria-hidden="true" className={styles.overlay} />
        <span className={`${styles.pill} ${pillClass} ${styles.done}`} style={pillStyle}>
          {t.seeVotes}
          <ArrowIcon />
        </span>
      </a>
    )
  }

  if (state === 'open') {
    return (
      <a className={styles.cell} style={position} href={href({ name: 'question', day })} aria-label={voted ? t.ariaVoted(label) : t.ariaOpen(label)}>
        {picture}
        {voted ? (
          donePill(t.voted, true)
        ) : (
          <span className={`${styles.pill} ${pillClass} ${styles.open} ${art.lockLight ? styles.openLight : ''}`} style={pillStyle}>
            {t.open}
            <ArrowIcon />
          </span>
        )}
      </a>
    )
  }

  return (
    <a className={styles.cell} style={position} href={href({ name: 'question', day })} aria-label={t.ariaLocked(label)}>
      {picture}
      <span aria-hidden="true" className={`${styles.lock} ${art.lockLight ? styles.lockLight : ''}`}>
        <LockIcon />
      </span>
    </a>
  )
}

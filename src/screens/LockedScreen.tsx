import { BackLink, Hero } from '../components/Hero'
import { dayLabel, type Day } from '../config/days'
import type { Participant } from '../config/participants'
import { STRINGS } from '../i18n'
import { href } from '../lib/route'
import styles from './Screen.module.css'

type Props = { day: Day; participant: Participant; today: Day | null }

export function LockedScreen({ day, participant, today }: Props) {
  const lang = participant.lang
  const t = STRINGS[lang]
  const date = dayLabel(day, lang)

  return (
    <main>
      <Hero day={day} lang={lang} variant="locked">
        <BackLink label={t.calendar} />
      </Hero>
      <div className={`${styles.body} ${styles.centered}`}>
        <div className={styles.middle}>
          <p className={styles.date}>{date}</p>
          <h1 className={styles.bigTitle}>{t.patience}</h1>
          <p className={styles.lead}>
            {t.opensOn(date)}
            {today && ` ${t.meanwhile}`}
          </p>
        </div>
        <div className={styles.footer}>
          {today && (
            <a className={styles.primary} href={href({ name: 'question', day: today })}>
              {t.openTodayDoor}
            </a>
          )}
          <a className={styles.secondary} href="#/">
            {t.backToCalendar}
          </a>
        </div>
      </div>
    </main>
  )
}

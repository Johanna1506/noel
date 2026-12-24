import { Hero } from '../components/Hero'
import { DAYS, type Day } from '../config/days'
import type { Participant } from '../config/participants'
import { QUESTIONS, answerLabels, type Results } from '../config/questions'
import { STRINGS } from '../i18n'
import styles from './Screen.module.css'

type Props = { day: Day; participant: Participant; results: Results; answer: string }

export function ThanksScreen({ day, participant, results, answer }: Props) {
  const lang = participant.lang
  const t = STRINGS[lang]
  const choice = answerLabels(day, results, answer, lang)
  const multiple = Boolean(QUESTIONS[day](results)?.multiple)

  return (
    <main>
      <Hero day={day} lang={lang} variant="thanks" />
      <div className={`${styles.body} ${styles.centered}`}>
        <div className={styles.middle}>
          <h1 className={styles.bigTitle}>{t.thanks(participant.name)}</h1>
          <p className={styles.lead}>{day === 9 ? t.thanksLast : t.thanksText}</p>
          {choice && (
            <div className={styles.choice}>
              <span className={styles.choiceLabel}>{multiple ? t.yourDates : t.yourChoice}</span>
              <span className={styles.choiceValue}>{choice}</span>
            </div>
          )}
          <div className={styles.progress}>
            <div aria-hidden="true" className={styles.track}>
              {DAYS.map((d) => (
                <span key={d} className={d < day ? styles.done : d === day ? styles.current : undefined} />
              ))}
            </div>
            <span>{t.progress(day)}</span>
          </div>
        </div>
        <a className={styles.primary} href="#/">
          {t.backToCalendar}
        </a>
      </div>
    </main>
  )
}

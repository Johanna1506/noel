import { useEffect, useState } from 'react'
import { BackLink, Hero } from '../components/Hero'
import { OptionArt } from '../components/OptionArt'
import type { Day } from '../config/days'
import { PARTICIPANTS, type Participant } from '../config/participants'
import { QUESTIONS, listText, resultText, splitAnswer, type Results } from '../config/questions'
import { store, type DayVote } from '../data/store'
import { STRINGS } from '../i18n'
import styles from './Screen.module.css'

type Props = { day: Day; participant: Participant; results: Results; token: string }

/** Case passée : le résultat, puis qui a voté quoi. */
export function VotesScreen({ day, participant, results, token }: Props) {
  const lang = participant.lang
  const t = STRINGS[lang]
  const question = QUESTIONS[day](results)
  const winner = resultText(day, results, lang)
  const [votes, setVotes] = useState<DayVote[] | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    store
      .dayVotes(token, day)
      .then((rows) => !cancelled && setVotes(rows))
      .catch(() => !cancelled && setFailed(true))
    return () => {
      cancelled = true
    }
  }, [token, day])

  const rows = (question?.options ?? [])
    .map((option, index) => ({
      option,
      index,
      voters: PARTICIPANTS.filter((p) =>
        votes?.some((v) => v.participantId === p.id && splitAnswer(v.answer).includes(option.id)),
      ).map((p) => p.name),
    }))
    .sort((a, b) => b.voters.length - a.voters.length || a.index - b.index)
  const missing = PARTICIPANTS.filter((p) => !votes?.some((v) => v.participantId === p.id)).map((p) => p.name)

  return (
    <main>
      <Hero day={day} lang={lang} variant="question">
        <BackLink label={t.calendar} />
      </Hero>
      <div className={styles.body}>
        {winner && (
          <p className={styles.result}>
            {t.result} <strong>{winner}</strong>
          </p>
        )}
        {question && <h1 className={styles.title}>{question.title[lang]}</h1>}
        <p className={styles.text}>{question?.multiple ? t.votesMultiple : t.votesIntro}</p>
        {failed && (
          <p className={`${styles.error} ${styles.spaced}`} role="alert">
            {t.votesError}
          </p>
        )}
        {votes && question && (
          <>
            <ul className={`${styles.list} ${styles.tally}`}>
              {rows.map(({ option, voters }) => (
                <li
                  key={option.id}
                  className={`${styles.option} ${styles.static} ${option.id === results[day] ? styles.picked : ''} ${voters.length === 0 ? styles.empty : ''}`}
                >
                  {option.art && <OptionArt art={option.art} overlay={question.overlay} size={56} />}
                  <span className={styles.optionText}>
                    <span className={styles.optionLabel}>{option.label[lang]}</span>
                    <span className={styles.caption}>{voters.length > 0 ? listText(voters, lang) : t.noVotes}</span>
                  </span>
                  <span className={styles.count}>
                    <span aria-hidden="true">{voters.length}</span>
                    <span className="visually-hidden">{t.voteCount(voters.length)}</span>
                  </span>
                </li>
              ))}
            </ul>
            {missing.length > 0 && (
              <p className={`${styles.note} ${styles.spaced}`}>
                {t.didNotVote} {listText(missing, lang)}
              </p>
            )}
          </>
        )}
        <div className={styles.footer}>
          <a className={`${styles.primary} ${styles.round}`} href="#/">
            {t.backToCalendar}
          </a>
        </div>
      </div>
    </main>
  )
}

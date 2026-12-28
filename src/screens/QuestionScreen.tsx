import { useState, type FormEvent } from 'react'
import { Api } from '../components/Api'
import { BackLink, Hero } from '../components/Hero'
import { CheckIcon } from '../components/Icons'
import { OptionArt } from '../components/OptionArt'
import type { Day } from '../config/days'
import type { Participant } from '../config/participants'
import { QUESTIONS, resultText, splitAnswer, type Question, type Results } from '../config/questions'
import { STRINGS } from '../i18n'
import styles from './Screen.module.css'

/** Taille des illustrations selon le nombre de réponses, comme sur les maquettes. */
function artSize(question: Question): number {
  if (question.artSize) return question.artSize
  const n = question.options.length
  return n <= 2 ? 96 : n === 3 ? 80 : 66
}

function Check({ on }: { on: boolean }) {
  return (
    <span aria-hidden="true" className={`${styles.check} ${on ? styles.checkOn : ''}`}>
      {on && <CheckIcon size={15} color="#FFF7EE" width={3.2} />}
    </span>
  )
}

type Props = {
  day: Day
  participant: Participant
  results: Results
  previous?: string
  onSubmit: (answer: string) => Promise<void>
}

export function QuestionScreen({ day, participant, results, previous, onSubmit }: Props) {
  const lang = participant.lang
  const t = STRINGS[lang]
  const question = QUESTIONS[day](results)
  // Une réponse enregistrée qui ne fait pas partie des choix du jour est ignorée.
  const [picked, setPicked] = useState<string[]>(() =>
    splitAnswer(previous).filter((id) => question?.options.some((o) => o.id === id)),
  )
  const [sending, setSending] = useState(false)
  const [failed, setFailed] = useState(false)
  const yesterday = day > 1 ? resultText((day - 1) as Day, results, lang) : null

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (!question || picked.length === 0 || sending) return
    const answer = question.options.filter((o) => picked.includes(o.id)).map((o) => o.id).join(',')
    setSending(true)
    setFailed(false)
    try {
      await onSubmit(answer)
    } catch {
      setFailed(true)
      setSending(false)
    }
  }

  return (
    <main>
      <Hero day={day} lang={lang} variant="question">
        <BackLink label={t.calendar} />
      </Hero>
      <form className={styles.body} onSubmit={submit}>
        {yesterday && (
          <p className={styles.result}>
            {t.yesterday} <strong>{yesterday}</strong>
          </p>
        )}
        {question ? (
          <>
            <h1 className={styles.title}>{question.title[lang]}</h1>
            <p className={styles.text}>{question.help?.[lang] ?? t.pickOne}</p>
            <fieldset className={styles.options}>
              <legend className="visually-hidden">{question.title[lang]}</legend>
              <div className={question.faces ? styles.faceGrid : styles.list}>
              {question.options.map((option) => {
                const on = picked.includes(option.id)
                const toggle = () =>
                  setPicked(question.multiple ? (on ? picked.filter((id) => id !== option.id) : [...picked, option.id]) : [option.id])
                const input = (
                  <input
                    className="visually-hidden"
                    type={question.multiple ? 'checkbox' : 'radio'}
                    name="answer"
                    value={option.id}
                    checked={on}
                    onChange={toggle}
                  />
                )
                if (question.faces) {
                  return (
                    <label key={option.id} className={`${styles.face} ${on ? styles.picked : ''}`}>
                      {input}
                      <span className={styles.avatar}>
                        {option.art && <OptionArt art={option.art} overlay={question.overlay} size={78} />}
                        <span className={styles.avatarCheck}>
                          <Check on={on} />
                        </span>
                      </span>
                      <span className={styles.faceName}>{option.label[lang]}</span>
                    </label>
                  )
                }
                return (
                  <label key={option.id} className={`${styles.option} ${on ? styles.picked : ''}`}>
                    {input}
                    {option.art && <OptionArt art={option.art} size={artSize(question)} />}
                    <span className={styles.optionText}>
                      <span className={styles.optionLabel}>{option.label[lang]}</span>
                      {option.caption && <span className={styles.caption}>{option.caption[lang]}</span>}
                      {option.detail && <span className={`${styles.caption} ${styles.detail}`}>{option.detail[lang]}</span>}
                    </span>
                    <Check on={on} />
                  </label>
                )
              })}
              </div>
            </fieldset>
            {question.api && (
              <div className={styles.api}>
                <span key={picked[0] ?? 'idle'} className={styles.apiHop}>
                  <Api size={96} />
                </span>
                <p className={styles.bubble}>
                  {picked[0]
                    ? question.api.picked[lang].replace('{name}', question.options.find((o) => o.id === picked[0])?.label[lang] ?? '')
                    : question.api.idle[lang]}
                </p>
              </div>
            )}
            <div className={styles.footer}>
              {failed && (
                <p className={styles.error} role="alert">
                  {t.sendError}
                </p>
              )}
              <button className={`${styles.primary} ${styles.round}`} type="submit" disabled={picked.length === 0 || sending}>
                {sending ? t.sending : t.submit}
              </button>
              <p className={styles.note}>{day === 9 ? t.openTodayLast : t.openToday}</p>
            </div>
          </>
        ) : (
          <p className={styles.lead}>{t.waiting}</p>
        )}
      </form>
    </main>
  )
}

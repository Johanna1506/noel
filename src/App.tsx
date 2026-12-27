import { useEffect, useState } from 'react'
import { Calendar } from './components/Calendar'
import { dayState, openDay } from './config/days'
import type { Participant } from './config/participants'
import type { Results } from './config/questions'
import { store, type Votes } from './data/store'
import { now } from './lib/clock'
import { go, useRoute } from './lib/route'
import { InvalidLinkScreen } from './screens/InvalidLinkScreen'
import { LockedScreen } from './screens/LockedScreen'
import { QuestionScreen } from './screens/QuestionScreen'
import { ThanksScreen } from './screens/ThanksScreen'
import { VotesScreen } from './screens/VotesScreen'

type State =
  | { status: 'loading' }
  | { status: 'invalid' }
  | { status: 'ready'; participant: Participant; votes: Votes; results: Results }

const token = new URLSearchParams(window.location.search).get('p') ?? ''

export function App() {
  const route = useRoute()
  const [state, setState] = useState<State>({ status: 'loading' })

  useEffect(() => {
    let cancelled = false
    Promise.all([store.whoAmI(token), store.myVotes(token), store.results(token)])
      .then(([participant, votes, results]) => {
        if (cancelled) return
        setState(participant ? { status: 'ready', participant, votes, results } : { status: 'invalid' })
      })
      .catch(() => !cancelled && setState({ status: 'invalid' }))
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (state.status !== 'ready') return
    const lang = state.participant.lang
    document.documentElement.lang = lang
    document.title = lang === 'fr' ? 'Où partons-nous ensemble ?' : 'Where are we going together?'
  }, [state])

  if (state.status === 'loading') return null
  if (state.status === 'invalid') return <InvalidLinkScreen />

  const { participant, votes, results } = state
  const current = now()

  if (route.name === 'question') {
    const dayStatus = dayState(route.day, current)
    if (dayStatus === 'future') {
      return <LockedScreen day={route.day} participant={participant} today={openDay(current)} />
    }
    if (dayStatus === 'open') {
      const day = route.day
      return (
        <QuestionScreen
          key={day}
          day={day}
          participant={participant}
          results={results}
          previous={votes[day]}
          onSubmit={async (answer) => {
            await store.castVote(token, day, answer)
            setState({ ...state, votes: { ...votes, [day]: answer } })
            go({ name: 'thanks', day })
          }}
        />
      )
    }
  }

  if (route.name === 'thanks') {
    const answer = votes[route.day]
    if (answer) return <ThanksScreen day={route.day} participant={participant} results={results} answer={answer} />
  }

  if (route.name === 'votes' && dayState(route.day, current) === 'past') {
    return <VotesScreen key={route.day} day={route.day} participant={participant} results={results} token={token} />
  }

  return <Calendar participant={participant} votes={votes} now={current} />
}

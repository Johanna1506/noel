import { useEffect, useState } from 'react'
import { isDay, type Day } from '../config/days'

export type Route =
  | { name: 'calendar' }
  | { name: 'question'; day: Day }
  | { name: 'thanks'; day: Day }
  | { name: 'votes'; day: Day }

function parse(hash: string): Route {
  const match = /^#\/(case|merci|votes)\/(\d)$/.exec(hash)
  if (match) {
    const day = Number(match[2])
    if (isDay(day)) {
      if (match[1] === 'case') return { name: 'question', day }
      if (match[1] === 'votes') return { name: 'votes', day }
      return { name: 'thanks', day }
    }
  }
  return { name: 'calendar' }
}

export function href(route: Route): string {
  if (route.name === 'question') return `#/case/${route.day}`
  if (route.name === 'thanks') return `#/merci/${route.day}`
  if (route.name === 'votes') return `#/votes/${route.day}`
  return '#/'
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parse(window.location.hash))
  useEffect(() => {
    const onChange = () => {
      setRoute(parse(window.location.hash))
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export function go(route: Route) {
  window.location.hash = href(route)
}

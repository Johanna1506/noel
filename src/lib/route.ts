import { useEffect, useState } from 'react'
import { isDay, type Day } from '../config/days'

export type Route = { name: 'calendar' } | { name: 'question'; day: Day } | { name: 'thanks'; day: Day }

function parse(hash: string): Route {
  const match = /^#\/(case|merci)\/(\d)$/.exec(hash)
  if (match) {
    const day = Number(match[2])
    if (isDay(day)) return match[1] === 'case' ? { name: 'question', day } : { name: 'thanks', day }
  }
  return { name: 'calendar' }
}

export function href(route: Route): string {
  if (route.name === 'question') return `#/case/${route.day}`
  if (route.name === 'thanks') return `#/merci/${route.day}`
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

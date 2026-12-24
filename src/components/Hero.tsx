import type { ReactNode } from 'react'
import { ART, type Box, type CaseArt } from '../art/cases'
import { dayNumber, monthLabel, type Day } from '../config/days'
import type { Lang } from '../config/participants'
import { BackIcon, LockIcon } from './Icons'
import styles from './Hero.module.css'

type Variant = 'question' | 'thanks' | 'locked'

const SIZE: Record<Variant, { w: number; h: number }> = {
  question: { w: 390, h: 200 },
  thanks: { w: 390, h: 300 },
  locked: { w: 390, h: 300 },
}

/** Zone où l'illustration est posée, selon l'écran et l'ancrage du motif. */
const REGION: Record<Variant, Record<CaseArt['anchor'], Box>> = {
  question: {
    center: { x: 180, y: 30, w: 200, h: 156 },
    top: { x: 180, y: 0, w: 200, h: 188 },
    bottom: { x: 180, y: 24, w: 200, h: 176 },
  },
  thanks: {
    center: { x: 90, y: 64, w: 210, h: 190 },
    top: { x: 90, y: 0, w: 210, h: 262 },
    bottom: { x: 90, y: 44, w: 210, h: 256 },
  },
  locked: {
    center: { x: 90, y: 56, w: 210, h: 200 },
    top: { x: 90, y: 0, w: 210, h: 262 },
    bottom: { x: 90, y: 44, w: 210, h: 256 },
  },
}

/** Le village est très large : on lui laisse plus de place. */
const REGION_FOR: Partial<Record<number, Partial<Record<Variant, Box>>>> = {
  29: { question: { x: 150, y: 24, w: 232, h: 176 } },
}

/** Où poser la pastille (coche ou cadenas), en fraction de l'illustration. */
const BADGE_AT: Record<number, [number, number]> = {
  25: [0.86, 0.5],
  26: [0.94, 0.18],
  27: [0.9, 0.62],
  28: [0.92, 0.6],
  29: [0.94, 0.36],
  30: [0.88, 0.55],
  31: [0.88, 0.2],
  1: [0.9, 0.28],
  2: [0.92, 0.42],
}

function placement(art: CaseArt, box: Box, region: Box) {
  const b =
    art.anchor === 'top'
      ? { ...box, y: 0, h: box.y + box.h }
      : art.anchor === 'bottom'
        ? { ...box, h: art.cell.h - box.y }
        : box
  const s = Math.min(region.w / b.w, region.h / b.h)
  const w = b.w * s
  const h = b.h * s
  const x = region.x + (region.w - w) / 2
  const y = art.anchor === 'top' ? region.y : art.anchor === 'bottom' ? region.y + region.h - h : region.y + (region.h - h) / 2
  return { s, x, y, w, h, tx: x - b.x * s, ty: y - b.y * s }
}

export function BackLink({ label }: { label: string }) {
  return (
    <a className={styles.back} href="#/">
      <BackIcon />
      {label}
    </a>
  )
}

type Props = { day: Day; lang: Lang; variant: Variant; children?: ReactNode }

export function Hero({ day, lang, variant, children }: Props) {
  const n = dayNumber(day)
  const art = ART[n]
  const { w, h } = SIZE[variant]
  // Le 26 est écrit à côté du cadeau, pas dessus : on ne le reprend pas dans l'illustration.
  const showNumber = variant === 'locked' && n !== 26
  const box = showNumber ? art.boxNum : art.box
  const at = placement(art, box, REGION_FOR[n]?.[variant] ?? REGION[variant][art.anchor])
  const ink = art.dark ? '#F5E0C8' : '#1A1C2E'
  const [bx, by] = BADGE_AT[n]
  const badge = { x: at.x + at.w * bx, y: at.y + at.h * by }
  const { Motif } = art

  return (
    <div className={styles.hero} style={{ color: ink, aspectRatio: `${w} / ${h}` }}>
      <svg aria-hidden="true" className={styles.art} viewBox={`0 0 ${w} ${h}`}>
        <defs>
          <linearGradient id="hero-bg" x1={art.bg.x1} y1={art.bg.y1} x2={art.bg.x2} y2={art.bg.y2}>
            {art.bg.stops.map(([offset, color]) => (
              <stop key={offset} offset={offset} stopColor={color} />
            ))}
          </linearGradient>
        </defs>
        <rect width={w} height={h} fill="url(#hero-bg)" />
        {variant === 'thanks' ? (
          <g>
            <circle cx="74" cy="104" r="5" fill="#EE5C3A" />
            <circle cx="322" cy="92" r="4.5" fill="#9CCB9E" />
            <circle cx="58" cy="214" r="4" fill="#FFF7EE" />
            <circle cx="338" cy="236" r="4" fill="#EE5C3A" />
            <circle cx="96" cy="160" r="3.5" fill="#9CCB9E" />
            <circle cx="300" cy="182" r="3" fill="#FFF7EE" />
          </g>
        ) : (
          <g fill="#FFF7EE" opacity="0.85">
            <circle cx="150" cy="96" r="1.8" />
            <circle cx="120" cy="210" r="1.6" />
            <circle cx="40" cy="64" r="1.4" />
          </g>
        )}
        {variant === 'question' && (
          <>
            <text x="20" y="138" className={styles.number} fill={ink}>
              {n}
              {n === 1 && lang === 'fr' && (
                <tspan className={styles.ordinal} dy="-26">
                  er
                </tspan>
              )}
            </text>
            <text x="22" y="166" className={styles.month} fill={ink}>
              {monthLabel(day, lang)}
            </text>
          </>
        )}
        <g transform={`translate(${at.tx} ${at.ty}) scale(${at.s})`}>
          <Motif p="hero-" num={showNumber} />
        </g>
        {variant === 'thanks' && (
          <g>
            <circle cx={badge.x} cy={badge.y} r="24" fill="#1A1C2E" stroke="#F4A9CB" strokeWidth="4" />
            <path
              d={`M${badge.x - 11} ${badge.y + 0.5}L${badge.x - 3.5} ${badge.y + 8}L${badge.x + 11} ${badge.y - 7}`}
              fill="none"
              stroke="#FFF7EE"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}
      </svg>
      {variant === 'locked' && (
        <span
          aria-hidden="true"
          className={styles.lock}
          style={{ left: `${(badge.x / w) * 100}%`, top: `${(badge.y / h) * 100}%` }}
        >
          <LockIcon size={19} />
        </span>
      )}
      {children}
    </div>
  )
}

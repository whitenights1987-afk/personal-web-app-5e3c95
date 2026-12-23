import { useEffect, useState, type CSSProperties } from 'react'
import { StickerImage } from '@/components/hq/paper'
import { prefersCalm } from '@/lib/preferences'

type Kind = 'fireworks' | 'bloom' | 'stars' | 'confetti'
type Burst = {
  id: number
  x: number
  y: number
  kind: Kind
  words: string
  calm: boolean
}

const kinds: Kind[] = ['fireworks', 'bloom', 'stars', 'confetti']
const words = [
  'Done and dusted!',
  'Bravissima, tiny task!',
  'Tile laid.',
  'The cat is impressed.',
  'Molto bene!',
  'Молодец!',
  'One less thing.',
  'Lemon-fresh!',
]
const colors = [
  '#ee7b22',
  '#f7d154',
  '#c92c74',
  '#1b8f93',
  '#e85f4f',
  '#3f6be0',
]
const flowers = ['s3-2', 's3-1', 's5-3']
const pick = <T,>(list: readonly T[]) =>
  list[Math.floor(Math.random() * list.length)]

let listener: ((burst: Burst) => void) | undefined
let lastKind: Kind | undefined
let count = 0

/** Call only from a real user action; nothing here runs on load. */
export function celebrate(x: number, y: number, message?: string) {
  const kind = pick(kinds.filter((k) => k !== lastKind))
  lastKind = kind
  listener?.({
    id: ++count,
    x,
    y,
    kind,
    words: message ?? pick(words),
    calm: prefersCalm(),
  })
}

export function Celebrations() {
  const [bursts, setBursts] = useState<Burst[]>([])
  useEffect(() => {
    const timers = new Set<number>()
    listener = (burst) => {
      setBursts((all) => [...all.slice(-3), burst])
      timers.add(
        window.setTimeout(
          () => setBursts((all) => all.filter((b) => b.id !== burst.id)),
          1900,
        ),
      )
    }
    return () => {
      listener = undefined
      timers.forEach((t) => window.clearTimeout(t))
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-60 overflow-hidden">
      {bursts.map((burst) => (
        <BurstView key={burst.id} {...burst} />
      ))}
      <p className="sr-only" aria-live="polite">
        {bursts.at(-1)?.words}
      </p>
    </div>
  )
}

function makePieces(kind: Kind) {
  const total = kind === 'fireworks' ? 30 : 20
  return Array.from({ length: total }, (_, i) => {
    const angle = (i / total) * Math.PI * 2 + Math.random() * 0.3
    const ring =
      kind === 'fireworks' ? (i % 2 ? 130 : 75) : 60 + Math.random() * 90
    return {
      color: colors[i % colors.length],
      style: {
        '--dx': `${Math.cos(angle) * ring}px`,
        '--dy': `${Math.sin(angle) * ring + (kind === 'confetti' ? 110 : 0)}px`,
        '--turn': `${Math.round(Math.random() * 540 - 270)}deg`,
        '--t': `${1000 + Math.random() * 500}ms`,
        '--s': 0.5 + Math.random() * 0.6,
      } as CSSProperties,
    }
  })
}

function BurstView({ x, y, kind, words: message, calm }: Burst) {
  const [pieces] = useState(() =>
    calm || kind === 'bloom' ? [] : makePieces(kind),
  )
  const width = typeof window === 'undefined' ? 390 : window.innerWidth
  return (
    <>
      <div className="absolute" style={{ left: x, top: y }}>
        {pieces.map(({ color, style }, i) => (
          <svg
            key={i}
            viewBox="0 0 20 20"
            className="particle size-5"
            style={style}
            fill={color}
          >
            {kind === 'stars' ? (
              <path d="M10 0l2.6 7.4L20 10l-7.4 2.6L10 20l-2.6-7.4L0 10l7.4-2.6z" />
            ) : kind === 'confetti' ? (
              <rect x="6" y="2" width="8" height="15" rx="1" />
            ) : (
              <circle cx="10" cy="10" r="5" />
            )}
          </svg>
        ))}
        {kind === 'bloom' &&
          !calm &&
          [
            [0, 0, 84],
            [-58, -26, 56],
            [56, -34, 62],
            [-28, 48, 48],
            [40, 42, 52],
          ].map(([left, top, size], i) => (
            <span
              key={i}
              className="bloom"
              style={{ left, top, width: size, animationDelay: `${i * 80}ms` }}
            >
              <StickerImage
                id={flowers[i % flowers.length]}
                className="w-full"
              />
            </span>
          ))}
      </div>
      <p
        className="label-strip hand arrive absolute -translate-x-1/2 text-lg font-bold whitespace-nowrap"
        style={{
          left: Math.min(Math.max(x, 125), width - 125),
          top: Math.max(y - 74, 12),
        }}
      >
        {message}
      </p>
    </>
  )
}

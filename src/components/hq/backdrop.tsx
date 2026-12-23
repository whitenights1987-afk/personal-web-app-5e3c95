import type { CSSProperties } from 'react'

export type Scene = 'town' | 'citrus' | 'balcony' | 'tiles' | 'cafe'
type Night = 'night-harbour' | 'night-street'

/** A softened photograph behind the page. Each room gets its own crop and night view. */
export function Backdrop({
  day,
  night,
  position = 'center',
}: {
  day: Scene
  night: Night
  position?: string
}) {
  return (
    <div
      aria-hidden
      className="backdrop"
      style={
        {
          '--day': `url(/img/backdrop-${day}.webp)`,
          '--night': `url(/img/backdrop-${night}.webp)`,
          '--pos': position,
        } as CSSProperties
      }
    />
  )
}

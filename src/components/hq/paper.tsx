import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type TapeKind = 'tile' | 'gingham' | 'lemon' | 'sea'

export function Tape({
  kind,
  className,
}: {
  kind: TapeKind
  className?: string
}) {
  return <span aria-hidden className={cn('tape', `tape-${kind}`, className)} />
}

/** A sheet of paper with a torn bottom edge. */
export function TornPaper({
  children,
  className,
  wrapClassName,
  tape,
  tapeClassName = '-top-3 left-8 -rotate-3',
}: {
  children: ReactNode
  className?: string
  wrapClassName?: string
  tape?: TapeKind
  tapeClassName?: string
}) {
  return (
    <div className={cn('torn-wrap', wrapClassName)}>
      {tape && <Tape kind={tape} className={tapeClassName} />}
      <div className={cn('torn p-4 pb-8 sm:p-6 sm:pb-9', className)}>
        {children}
      </div>
    </div>
  )
}

export function StickerImage({
  id,
  className,
  alt = '',
}: {
  id: string
  className?: string
  alt?: string
}) {
  return (
    <img
      src={`/stickers/${id}.webp`}
      alt={alt}
      loading="lazy"
      draggable={false}
      className={cn(
        'pointer-events-none object-contain select-none',
        className,
      )}
    />
  )
}

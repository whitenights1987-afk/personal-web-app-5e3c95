import {
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from 'react'
import {
  Check,
  Minus,
  Plus,
  RotateCcw,
  RotateCw,
  Sticker,
  Trash2,
} from 'lucide-react'
import { StickerBrowser } from '@/components/hq/sticker-browser'
import { StickerImage } from '@/components/hq/paper'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { stickerName } from '@/content/stickers'
import {
  bringToFront,
  changeSticker,
  MAX_SIZE,
  MIN_SIZE,
  placedStickers,
  placeSticker,
  removeSticker,
  type Placed,
} from '@/lib/sticker-data'
import { cn } from '@/lib/utils'

const clamp = (n: number, low: number, high: number) =>
  Math.min(high, Math.max(low, n))

/**
 * Any page content that can be decorated. `page` is the storage key.
 * Stickers can be dragged, or selected and then moved by tapping an empty spot.
 */
export function StickerBoard({
  page,
  children,
  className,
  selected,
  onSelect,
  drawer = true,
}: {
  page: string
  children?: ReactNode
  className?: string
  selected: string | null
  onSelect: (id: string | null) => void
  /** Show the button that opens the sticker drawer. */
  drawer?: boolean
}) {
  const stickers = placedStickers.useStore()[page] ?? []
  const board = useRef<HTMLDivElement>(null)
  const grip = useRef({ dx: 0, dy: 0 })
  const [drag, setDrag] = useState<{ id: string; x: number; y: number } | null>(
    null,
  )
  const [drawerOpen, setDrawerOpen] = useState(false)
  const current = stickers.find((s) => s.id === selected)

  function toPercent(clientX: number, clientY: number) {
    const box = board.current!.getBoundingClientRect()
    return {
      x: clamp(((clientX - box.left) / box.width) * 100, 3, 97),
      y: clamp(((clientY - box.top) / box.height) * 100, 3, 97),
    }
  }

  function startDrag(e: PointerEvent, s: Placed) {
    if (e.button !== 0) return
    e.stopPropagation()
    e.currentTarget.setPointerCapture(e.pointerId)
    const box = board.current!.getBoundingClientRect()
    grip.current = {
      dx: e.clientX - (box.left + (s.x / 100) * box.width),
      dy: e.clientY - (box.top + (s.y / 100) * box.height),
    }
    onSelect(s.id)
    setDrag({ id: s.id, x: s.x, y: s.y })
  }

  function moveDrag(e: PointerEvent, id: string) {
    if (drag?.id !== id) return
    setDrag({
      id,
      ...toPercent(e.clientX - grip.current.dx, e.clientY - grip.current.dy),
    })
  }

  function endDrag(id: string) {
    if (drag?.id !== id) return
    changeSticker(page, id, { x: drag.x, y: drag.y })
    setDrag(null)
  }

  function tapBoard(e: MouseEvent) {
    if (!current || (e.target as Element).closest('textarea, input, button, a'))
      return
    changeSticker(page, current.id, toPercent(e.clientX, e.clientY))
  }

  const resize = (s: Placed, by: number) =>
    changeSticker(page, s.id, { size: clamp(s.size + by, MIN_SIZE, MAX_SIZE) })
  const rotate = (s: Placed, by: number) =>
    changeSticker(page, s.id, { turn: (s.turn + by) % 360 })
  const remove = (s: Placed) => {
    removeSticker(page, s.id)
    onSelect(null)
  }

  function onKey(e: KeyboardEvent, s: Placed) {
    const move = (x: number, y: number) =>
      changeSticker(page, s.id, {
        x: clamp(s.x + x, 3, 97),
        y: clamp(s.y + y, 3, 97),
      })
    const actions: Record<string, () => void> = {
      ArrowLeft: () => move(-2, 0),
      ArrowRight: () => move(2, 0),
      ArrowUp: () => move(0, -2),
      ArrowDown: () => move(0, 2),
      '+': () => resize(s, 14),
      '=': () => resize(s, 14),
      '-': () => resize(s, -14),
      '[': () => rotate(s, -12),
      ']': () => rotate(s, 12),
      Delete: () => remove(s),
      Backspace: () => remove(s),
      Escape: () => onSelect(null),
    }
    if (actions[e.key]) {
      e.preventDefault()
      actions[e.key]()
    }
  }

  return (
    <div>
      <div
        ref={board}
        onClick={tapBoard}
        className={cn('relative overflow-clip', className)}
      >
        {children}
        {stickers.map((s) => {
          const at = drag?.id === s.id ? drag : s
          return (
            <button
              key={s.id}
              type="button"
              aria-label={`${stickerName(s.sticker)}. Arrow keys move, plus and minus resize, brackets turn, Delete removes.`}
              aria-pressed={selected === s.id}
              onFocus={() => onSelect(s.id)}
              onPointerDown={(e) => startDrag(e, s)}
              onPointerMove={(e) => moveDrag(e, s.id)}
              onPointerUp={() => endDrag(s.id)}
              onPointerCancel={() => setDrag(null)}
              onKeyDown={(e) => onKey(e, s)}
              className={cn(
                'sticker absolute touch-none rounded-xl',
                drag?.id === s.id ? 'cursor-grabbing' : 'cursor-grab',
                selected === s.id &&
                  'outline-2 outline-offset-2 outline-dashed outline-ring',
              )}
              style={{
                left: `${at.x}%`,
                top: `${at.y}%`,
                width: s.size,
                height: s.size,
                transform: `translate(-50%, -50%) rotate(${s.turn}deg)`,
              }}
            >
              <StickerImage
                id={s.sticker}
                className="size-full drop-shadow-md"
              />
            </button>
          )
        })}
      </div>

      <div className="mt-2 flex min-h-12 flex-wrap items-center gap-0.5">
        {current ? (
          <div
            role="group"
            aria-label={`Adjust ${stickerName(current.sticker)}`}
            className="flex items-center"
          >
            <button
              type="button"
              className="icon-btn"
              aria-label="Smaller"
              disabled={current.size <= MIN_SIZE}
              onClick={() => resize(current, -14)}
            >
              <Minus className="size-5" />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="Bigger"
              disabled={current.size >= MAX_SIZE}
              onClick={() => resize(current, 14)}
            >
              <Plus className="size-5" />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="Turn left"
              onClick={() => rotate(current, -12)}
            >
              <RotateCcw className="size-5" />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="Turn right"
              onClick={() => rotate(current, 12)}
            >
              <RotateCw className="size-5" />
            </button>
            <button
              type="button"
              className="tap h-11 cursor-pointer rounded-full px-3 font-medium hover:bg-accent"
              onClick={() => bringToFront(page, current.id)}
            >
              To front
            </button>
            <button
              type="button"
              className="icon-btn text-destructive dark:text-[#ff9a9a]"
              aria-label="Remove sticker"
              onClick={() => remove(current)}
            >
              <Trash2 className="size-5" />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="Finish adjusting"
              onClick={() => onSelect(null)}
            >
              <Check className="size-5" />
            </button>
          </div>
        ) : (
          drawer && (
            <button
              type="button"
              className="btn btn-quiet"
              onClick={() => setDrawerOpen(true)}
            >
              <Sticker className="size-5" /> Add a sticker
            </button>
          )
        )}
        {!current && !drawer && (
          <p className="text-muted-foreground">
            {stickers.length
              ? 'Tap a sticker to pick it up.'
              : 'A blank page. Tap any sticker to add it here.'}
          </p>
        )}
      </div>

      {drawer && (
        <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
          <SheetContent
            side="bottom"
            className="max-h-[78svh] gap-2 overflow-y-auto rounded-t-3xl border-0 pb-6"
          >
            <SheetHeader className="pb-0">
              <SheetTitle className="hand text-2xl">Sticker drawer</SheetTitle>
              <SheetDescription className="text-base">
                Tap one to stick it on the page.
              </SheetDescription>
            </SheetHeader>
            <div className="mx-auto w-full max-w-3xl px-4">
              <StickerBrowser
                onPick={(id) => {
                  onSelect(placeSticker(page, id))
                  setDrawerOpen(false)
                }}
              />
            </div>
          </SheetContent>
        </Sheet>
      )}
    </div>
  )
}

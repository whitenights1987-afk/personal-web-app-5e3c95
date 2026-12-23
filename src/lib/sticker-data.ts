import { createStore, newId } from '@/lib/local-store'

/** x and y are the sticker's centre, as a percentage of its page. */
export type Placed = {
  id: string
  sticker: string
  x: number
  y: number
  size: number
  turn: number
}

export const MIN_SIZE = 44
export const MAX_SIZE = 220

/** Keyed by page, e.g. "practice" or "today:2026-12-23". */
export const placedStickers = createStore<Record<string, Placed[]>>(
  'placed-stickers',
  () => ({
    practice: [
      { id: 'a', sticker: 's4-5', x: 26, y: 34, size: 128, turn: -7 },
      { id: 'b', sticker: 's1-1', x: 72, y: 56, size: 112, turn: 6 },
    ],
  }),
)

export const favoriteStickers = createStore<string[]>(
  'favorite-stickers',
  () => ['s1-1', 's3-1', 's5-9'],
)

export function toggleFavorite(id: string) {
  favoriteStickers.set((all) =>
    all.includes(id) ? all.filter((s) => s !== id) : [...all, id],
  )
}

export function placeSticker(page: string, sticker: string) {
  const id = newId()
  const near = (middle: number) => middle + (Math.random() - 0.5) * 36
  placedStickers.set((all) => ({
    ...all,
    [page]: [
      ...(all[page] ?? []),
      {
        id,
        sticker,
        x: near(50),
        y: near(50),
        size: 92,
        turn: Math.round(near(0) / 2),
      },
    ],
  }))
  return id
}

export function changeSticker(
  page: string,
  id: string,
  change: Partial<Placed>,
) {
  placedStickers.set((all) => ({
    ...all,
    [page]: (all[page] ?? []).map((s) =>
      s.id === id ? { ...s, ...change } : s,
    ),
  }))
}

export function bringToFront(page: string, id: string) {
  placedStickers.set((all) => {
    const list = all[page] ?? []
    const target = list.find((s) => s.id === id)
    return target
      ? { ...all, [page]: [...list.filter((s) => s.id !== id), target] }
      : all
  })
}

export function removeSticker(page: string, id: string) {
  placedStickers.set((all) => ({
    ...all,
    [page]: (all[page] ?? []).filter((s) => s.id !== id),
  }))
}

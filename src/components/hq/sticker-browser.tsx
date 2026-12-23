import { useState } from 'react'
import { Heart } from 'lucide-react'
import { StickerImage } from '@/components/hq/paper'
import { allStickers, stickerPacks } from '@/content/stickers'
import { favoriteStickers, toggleFavorite } from '@/lib/sticker-data'
import { cn } from '@/lib/utils'

/** Pack picker and thumbnails. Used on the library page and inside the drawer. */
export function StickerBrowser({ onPick }: { onPick: (id: string) => void }) {
  const favorites = favoriteStickers.useStore()
  const [open, setOpen] = useState(stickerPacks[0].id)
  const showingFavorites = open === 'favorites'
  const stickers = showingFavorites
    ? allStickers.filter((s) => favorites.includes(s.id))
    : (stickerPacks.find((p) => p.id === open)?.stickers ?? [])

  const tab = (id: string, name: string, cover: React.ReactNode) => (
    <button
      key={id}
      type="button"
      aria-pressed={open === id}
      onClick={() => setOpen(id)}
      className={cn(
        'tap hand flex h-12 flex-none cursor-pointer items-center gap-2 rounded-full border-2 pr-4 pl-2 font-semibold whitespace-nowrap transition-colors',
        open === id
          ? 'border-[var(--ink)] bg-[var(--lemon)] text-[var(--ink)]'
          : 'border-transparent bg-muted hover:bg-accent',
      )}
    >
      {cover}
      {name}
    </button>
  )

  return (
    <div className="min-w-0">
      <div
        className="-mx-1 flex gap-2 overflow-x-auto px-1 py-1.5"
        role="group"
        aria-label="Sticker packs"
      >
        {tab(
          'favorites',
          'Favourites',
          <Heart className="ml-1 size-5 fill-[var(--bougainvillea)] text-[var(--bougainvillea)]" />,
        )}
        {stickerPacks.map((p) =>
          tab(
            p.id,
            p.name,
            <StickerImage id={p.stickers[0].id} className="size-8" />,
          ),
        )}
      </div>
      {stickers.length === 0 ? (
        <p className="px-2 py-10 text-center text-muted-foreground">
          No favourites yet. Tap the heart beside any sticker to keep it here.
        </p>
      ) : (
        <ul className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4">
          {stickers.map((s) => {
            const loved = favorites.includes(s.id)
            return (
              <li key={s.id} className="relative">
                <button
                  type="button"
                  onClick={() => onPick(s.id)}
                  aria-label={`Add ${s.name}`}
                  className="tap flex w-full cursor-pointer flex-col items-center gap-1 rounded-2xl bg-muted p-2 pt-3 transition-transform hover:-rotate-1 hover:bg-accent active:scale-95"
                >
                  <StickerImage
                    id={s.id}
                    className="h-20 w-full drop-shadow-md"
                  />
                  <span className="line-clamp-2 min-h-[2.3em] text-center text-[0.9rem] leading-tight">
                    {s.name}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleFavorite(s.id)}
                  aria-pressed={loved}
                  aria-label={`Favourite ${s.name}`}
                  className="icon-btn absolute -top-1 -right-1 hover:bg-transparent"
                >
                  <Heart
                    className={cn(
                      'size-5 text-[var(--bougainvillea)] dark:text-[#ff8fbf]',
                      loved && 'fill-current',
                    )}
                  />
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

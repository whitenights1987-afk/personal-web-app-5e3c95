import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Backdrop } from '@/components/hq/backdrop'
import { StickerBoard } from '@/components/hq/sticker-board'
import { StickerBrowser } from '@/components/hq/sticker-browser'
import { Tape } from '@/components/hq/paper'
import { placeSticker } from '@/lib/sticker-data'

export const Route = createFileRoute('/house/stickers')({
  component: StickerLibrary,
})

function StickerLibrary() {
  const [selected, setSelected] = useState<string | null>(null)
  return (
    <>
      <Backdrop day="tiles" night="night-street" position="30% 60%" />
      <h1 className="label-strip -rotate-1 px-5 py-3 text-4xl leading-none font-extrabold sm:text-5xl">
        Sticker library
      </h1>
      <div className="mt-7 grid items-start gap-7 lg:grid-cols-2">
        <section
          className="paper min-w-0 p-3 sm:p-5 lg:sticky lg:top-5"
          aria-label="Practice page"
        >
          <Tape kind="gingham" className="-top-3 left-10 -rotate-3" />
          <StickerBoard
            page="practice"
            selected={selected}
            onSelect={setSelected}
            drawer={false}
            className="ruled h-72 rounded-xl bg-background sm:h-96 lg:h-[30rem]"
          />
          <p className="px-1 text-muted-foreground">
            Drag to move. Or pick one up, then tap where it should go.
          </p>
        </section>
        <section
          className="paper min-w-0 p-3 sm:p-5"
          aria-label="Sticker packs"
        >
          <StickerBrowser
            onPick={(id) => setSelected(placeSticker('practice', id))}
          />
        </section>
      </div>
    </>
  )
}

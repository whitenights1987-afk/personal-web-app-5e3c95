import { useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { KeyRound } from 'lucide-react'
import { Backdrop } from '@/components/hq/backdrop'
import { MagicBall } from '@/components/hq/magic-ball'
import { StickerImage, Tape, TornPaper } from '@/components/hq/paper'
import { Radio } from '@/components/hq/radio'
import { ThemeButton } from '@/components/hq/theme-button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import { samplePosts } from '@/content/fixtures'

export const Route = createFileRoute('/porch')({
  head: () => ({ meta: [{ title: 'The front porch | My Little HQ' }] }),
  component: Porch,
})

const photo = (name: string, w: number, h: number) =>
  `/.netlify/images?url=/img/photo-${name}.jpg&w=${w}&h=${h}&fit=cover&fm=webp`

function Porch() {
  const [openPost, setOpenPost] = useState<string | null>(null)
  const post = samplePosts.find((p) => p.id === openPost)
  const [lead, ...others] = samplePosts

  return (
    <>
      <Backdrop day="town" night="night-harbour" position="60% 40%" />
      <header className="paper sticky top-2 z-30 mx-3 mt-2 flex max-w-content items-center gap-1 py-1 pr-1.5 pl-3 sm:mx-6 xl:mx-auto">
        <Link
          to="/"
          className="tap hand flex min-h-11 items-center gap-2 rounded-xl text-xl font-extrabold"
        >
          <StickerImage id="s5-12" className="size-9" />
          <span className="leading-none">My Little HQ</span>
        </Link>
        <nav aria-label="Porch" className="ml-auto flex items-center">
          <a
            href="#notes"
            className="tap hidden min-h-11 items-center rounded-full px-3 font-medium hover:bg-accent sm:flex"
          >
            Essays
          </a>
          <a
            href="#radio"
            className="tap hidden min-h-11 items-center rounded-full px-3 font-medium hover:bg-accent sm:flex"
          >
            Radio
          </a>
          <a
            href="#ball"
            className="tap hidden min-h-11 items-center rounded-full px-3 font-medium hover:bg-accent sm:flex"
          >
            Magic ball
          </a>
          <ThemeButton />
          <Link
            to="/login"
            className="icon-btn"
            aria-label="Private house, log in"
          >
            <KeyRound className="size-5" />
          </Link>
        </nav>
      </header>

      <main className="mx-auto flex max-w-content flex-col gap-14 px-4 pt-8 pb-16 sm:px-6 sm:pt-14">
        <section className="grid items-center gap-8 md:grid-cols-[1.1fr_1fr]">
          <TornPaper tape="gingham" className="p-6 pb-10 sm:p-9 sm:pb-12">
            <h1 className="text-[2.6rem] leading-[1.02] font-extrabold sm:text-6xl">
              Sit down, the kettle’s on.
            </h1>
            <p className="mt-4 max-w-[34ch] text-xl leading-snug">
              Small essays, music through the window, and a ball that thinks it
              knows your future. Shoes on or off, both fine.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#notes" className="btn btn-main">
                Read something
              </a>
              <a href="#ball" className="btn">
                Ask the ball
              </a>
            </div>
          </TornPaper>
          <div
            className="relative mx-auto h-76 w-full max-w-md sm:h-96"
            aria-hidden
          >
            <figure className="paper arrive absolute top-0 left-1 w-[62%] -rotate-5 rounded-md p-2.5 pb-9">
              <img
                src={photo('town', 560, 560)}
                alt=""
                className="aspect-square w-full rounded-sm object-cover"
              />
              <Tape kind="tile" className="-top-3 left-1/3 rotate-2" />
            </figure>
            <figure
              className="paper arrive absolute right-1 bottom-0 w-[52%] rotate-6 rounded-md p-2.5 pb-8"
              style={{ '--i': 2 } as React.CSSProperties}
            >
              <img
                src={photo('balcony', 480, 480)}
                alt=""
                className="aspect-square w-full rounded-sm object-cover"
              />
              <Tape kind="lemon" className="-top-3 left-1/4 -rotate-6" />
            </figure>
            <StickerImage
              id="s1-3"
              className="absolute bottom-0 left-0 size-32 -rotate-3 drop-shadow-lg sm:size-40"
            />
          </div>
        </section>

        <section id="notes" className="scroll-mt-24">
          <h2 className="label-strip -rotate-1 text-3xl font-extrabold">
            Essays
          </h2>
          <p className="label-strip mt-2 ml-2">
            Sample writing, until yours moves in.
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-[1.35fr_1fr] md:grid-rows-2">
            <PostCard post={lead} big onOpen={setOpenPost} />
            {others.map((p) => (
              <PostCard key={p.id} post={p} onOpen={setOpenPost} />
            ))}
          </div>
        </section>

        <section className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:items-start">
          <div id="radio" className="scroll-mt-24">
            <h2 className="label-strip mb-5 rotate-1 text-3xl font-extrabold">
              Porch radio
            </h2>
            <Radio />
            <p className="label-strip mt-4">
              Three little stations, played live by your browser. No account
              needed.
            </p>
          </div>
          <TornPaper
            wrapClassName="scroll-mt-24"
            tape="sea"
            tapeClassName="-top-3 right-10 rotate-3"
          >
            <div id="ball" className="scroll-mt-24">
              <h2 className="mb-5 text-center text-3xl font-extrabold">
                The all-knowing ball
              </h2>
              <MagicBall />
            </div>
          </TornPaper>
        </section>

        <section className="paper flex flex-col items-center gap-5 p-6 text-center sm:flex-row sm:p-8 sm:text-left">
          <StickerImage id="s5-12" className="size-32 flex-none" />
          <div className="flex-1">
            <h2 className="text-3xl font-extrabold">
              This door is the private one
            </h2>
            <p className="mt-1 text-lg">
              Behind it is My Little Spotaya: plans, journals, and a great many
              stickers. It belongs to whoever lives here.
            </p>
          </div>
          <Link to="/login" className="btn btn-main">
            I live here
          </Link>
        </section>
      </main>

      <Dialog open={!!post} onOpenChange={(open) => !open && setOpenPost(null)}>
        <DialogContent className="max-h-[88svh] overflow-y-auto bg-card sm:max-w-xl">
          {post && (
            <article>
              <StickerImage id={post.sticker} className="mb-3 size-24" />
              <DialogTitle className="text-3xl leading-tight font-extrabold">
                {post.title}
              </DialogTitle>
              <DialogDescription className="mt-1 text-base">
                Sample essay, {post.minutes} minute read
              </DialogDescription>
              {post.body.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-xl leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </article>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}

function PostCard({
  post,
  big = false,
  onOpen,
}: {
  post: (typeof samplePosts)[number]
  big?: boolean
  onOpen: (id: string) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(post.id)}
      className={`paper tap group flex cursor-pointer gap-4 overflow-hidden p-5 text-left transition-transform hover:-translate-y-1 ${
        big ? 'flex-col justify-between md:row-span-2 md:p-8' : 'items-center'
      }`}
    >
      <span
        className={`grid flex-none place-items-center rounded-2xl transition-transform group-hover:rotate-3 ${
          big ? 'h-48 w-full md:h-72' : 'size-24'
        }`}
        style={{
          background: `color-mix(in srgb, ${post.color} 45%, var(--card))`,
        }}
      >
        <StickerImage
          id={post.sticker}
          className={big ? 'size-40 md:size-56' : 'size-20'}
        />
      </span>
      <span className="min-w-0">
        <span
          className={`hand block leading-tight font-bold ${big ? 'text-3xl' : 'text-xl'}`}
        >
          {post.title}
        </span>
        <span className={big ? 'mt-2 block text-lg' : 'mt-1 line-clamp-2'}>
          {post.body[0]}
        </span>
      </span>
    </button>
  )
}

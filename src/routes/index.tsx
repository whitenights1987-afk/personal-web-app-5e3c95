import { useEffect, useRef, useState } from 'react'
import {
  createFileRoute,
  Link,
  useNavigate,
  useRouter,
} from '@tanstack/react-router'
import { Backdrop } from '@/components/hq/backdrop'
import { ThemeButton } from '@/components/hq/theme-button'
import { prefersCalm } from '@/lib/preferences'

export const Route = createFileRoute('/')({
  component: FrontDoor,
})

const facade = (width: number) =>
  `/.netlify/images?url=/img/facade.jpg&w=${width}&fm=webp&q=78`

/** The same painting is used for the wall and both door leaves, so it downloads once. */
const painting = {
  src: facade(1600),
  srcSet: `${facade(1600)} 1600w, ${facade(2400)} 2400w`,
  sizes: 'max(100vw, 150svh)',
  draggable: false,
}

function FrontDoor() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const router = useRouter()
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  function enter() {
    if (open) return
    setOpen(true)
    void router.preloadRoute({ to: '/porch' })
    timer.current = window.setTimeout(
      () => void navigate({ to: '/porch' }),
      prefersCalm() ? 0 : 1350,
    )
  }

  return (
    <main className="relative h-svh min-h-[30rem] overflow-hidden">
      <Backdrop day="town" night="night-harbour" />
      <div className="door-stage" data-open={open}>
        <img
          {...painting}
          alt="A whitewashed house with a blue double door framed in painted tiles, a lemon tree, bougainvillea, and a sleeping ginger cat"
          fetchPriority="high"
          className="absolute inset-0 size-full max-w-none"
        />
        <button
          type="button"
          onClick={enter}
          aria-label="Open the front door"
          className="door-hole"
          style={{ backgroundImage: 'url(/img/backdrop-balcony.webp)' }}
        >
          <span className="door-leaf door-leaf-l">
            <img {...painting} alt="" />
          </span>
          <span className="door-leaf door-leaf-r">
            <img {...painting} alt="" />
          </span>
        </button>
        <div className="night-wash" />
      </div>

      <div
        className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4 transition-opacity duration-300 sm:p-8"
        style={{ opacity: open ? 0 : 1 }}
      >
        <div className="label-strip arrive -rotate-2 px-5 py-3">
          <h1 className="text-[2.1rem] leading-none font-extrabold sm:text-6xl">
            My Little HQ
          </h1>
          <p className="mt-1 text-lg leading-tight sm:text-xl">
            A public porch, a private house.
          </p>
        </div>
        <ThemeButton className="bg-card shadow-[var(--paper-shadow)]" />
      </div>

      <div
        className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-center gap-3 p-5 pb-7 transition-opacity duration-300"
        style={{ opacity: open ? 0 : 1 }}
      >
        <button type="button" className="btn btn-main text-lg" onClick={enter}>
          Knock and come in
        </button>
        <Link to="/login" className="btn">
          I live here
        </Link>
      </div>
    </main>
  )
}

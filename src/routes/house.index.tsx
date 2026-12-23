import { useState, type CSSProperties, type ReactNode } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import {
  Dices,
  ListChecks,
  Shuffle,
  SlidersHorizontal,
  Sticker,
} from 'lucide-react'
import { Backdrop } from '@/components/hq/backdrop'
import { celebrate } from '@/components/hq/celebrations'
import { CountdownCard } from '@/components/hq/countdown-card'
import { StickerImage, Tape, TornPaper } from '@/components/hq/paper'
import { Radio } from '@/components/hq/radio'
import { ProgressTiles, QuickAdd, TaskList } from '@/components/hq/tasks'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Switch } from '@/components/ui/switch'
import { funnies, proverbs } from '@/content/fixtures'
import { friendlyDay, longDate, todayIso } from '@/lib/dates'
import { hiddenWidgets, plans, tasks, tasksFor } from '@/lib/house-data'

export const Route = createFileRoute('/house/')({
  component: HouseHome,
})

const widgets = [
  { id: 'progress', name: 'Painted tiles' },
  { id: 'upcoming', name: 'Coming up' },
  { id: 'countdown', name: 'Countdown' },
  { id: 'music', name: 'Radio' },
  { id: 'proverb', name: 'Proverb' },
  { id: 'funny', name: 'Daily nonsense' },
]
const surprises = [
  'Drink some water, sailor.',
  'You get one free nap.',
  'Go look at the sky.',
  'The sardine believes in you.',
  'Text someone a lemon.',
  'Stretch like the cat.',
]
const random = (length: number) => Math.floor(Math.random() * length)
const another = (now: number, length: number) =>
  (now + 1 + random(length - 1)) % length

function greeting() {
  const hour = new Date().getHours()
  if (hour < 5) return 'Still up?'
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

function HouseHome() {
  const today = todayIso()
  const todays = tasksFor(tasks.useStore(), today)
  const priorities = todays.filter((t) => t.priority === 'must')
  const rest = todays.filter((t) => t.priority !== 'must')
  const now = new Date().toTimeString().slice(0, 5)
  const upcoming = plans
    .useStore()
    .filter((p) => p.date > today || (p.date === today && p.end >= now))
    .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start))
    .slice(0, 4)
  const hidden = hiddenWidgets.useStore()
  const shows = (id: string) => !hidden.includes(id)
  const [arranging, setArranging] = useState(false)
  const [proverb, setProverb] = useState(() => random(proverbs.length))
  const [funny, setFunny] = useState(() => random(funnies.length))

  return (
    <>
      <Backdrop day="balcony" night="night-harbour" position="20% 40%" />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="label-strip arrive -rotate-1 px-5 py-3">
          <h1 className="text-4xl leading-none font-extrabold sm:text-5xl">
            {greeting()}
          </h1>
          <p className="mt-1 text-lg">{longDate(today)}</p>
        </div>
        <button
          type="button"
          className="btn btn-quiet bg-card"
          onClick={() => setArranging(true)}
        >
          <SlidersHorizontal className="size-5" /> Choose widgets
        </button>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <Link to="/house/today" className="btn">
          <ListChecks className="size-5" /> Plan the day
        </Link>
        <Link to="/house/stickers" className="btn">
          <Sticker className="size-5" /> Stickers
        </Link>
        <button
          type="button"
          className="btn btn-main"
          onClick={(e) => {
            const box = e.currentTarget.getBoundingClientRect()
            celebrate(
              box.left + box.width / 2,
              box.top,
              surprises[random(surprises.length)],
            )
          }}
        >
          <Dices className="size-5" /> Surprise me
        </button>
      </div>

      <div className="mt-8 grid items-start gap-7 md:grid-cols-[1.25fr_1fr]">
        <div className="flex min-w-0 flex-col gap-7">
          <TornPaper tape="gingham" wrapClassName="arrive">
            <h2 className="text-2xl font-extrabold">First things</h2>
            <TaskList
              tasks={priorities}
              empty="No musts today. Suspicious, but lovely."
            />
            <h2 className="mt-5 text-2xl font-extrabold">Also due today</h2>
            <TaskList tasks={rest} empty="Nothing else on the list." />
            <QuickAdd date={today} />
          </TornPaper>
          {shows('progress') && todays.length > 0 && (
            <Card order={1}>
              <ProgressTiles tasks={todays} />
            </Card>
          )}
          {shows('funny') && (
            <Card order={3}>
              <div className="flex items-center gap-4">
                <StickerImage
                  id={funnies[funny].sticker}
                  className="size-28 flex-none sm:size-36"
                />
                <div className="min-w-0">
                  <h2 className="text-xl font-bold">Daily nonsense</h2>
                  <p className="mt-1 text-lg leading-snug">
                    {funnies[funny].text}
                  </p>
                  <button
                    type="button"
                    className="btn btn-quiet mt-3"
                    onClick={() => setFunny((i) => another(i, funnies.length))}
                  >
                    <Shuffle className="size-4" /> More nonsense
                  </button>
                </div>
              </div>
            </Card>
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-7">
          {shows('countdown') && (
            <Card order={1}>
              <Tape kind="sea" className="-top-3 right-8 rotate-3" />
              <CountdownCard />
            </Card>
          )}
          {shows('upcoming') && (
            <Card order={2}>
              <h2 className="text-2xl font-extrabold">Coming up</h2>
              {upcoming.length === 0 && (
                <p className="mt-1 text-muted-foreground">
                  Nothing planned. Enjoy the quiet.
                </p>
              )}
              <ul className="mt-2 divide-y divide-dashed divide-input">
                {upcoming.map((p) => (
                  <li
                    key={p.id}
                    className="flex items-baseline justify-between gap-3 py-2"
                  >
                    <span className="min-w-0 font-medium break-words">
                      {p.title}
                    </span>
                    <span className="flex-none text-right text-muted-foreground">
                      {friendlyDay(p.date)}, {p.start}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          )}
          {shows('music') && <Radio />}
          {shows('proverb') && (
            <div
              className="paper arrive bg-[var(--cobalt)]! p-6 text-[#fffaf0]! md:rotate-1"
              style={{ '--i': 4 } as CSSProperties}
            >
              <blockquote
                lang={proverbs[proverb].lang}
                className="hand text-2xl leading-snug font-bold"
              >
                {proverbs[proverb].text}
              </blockquote>
              <p className="mt-2 text-lg">{proverbs[proverb].meaning}</p>
              <button
                type="button"
                className="btn btn-quiet mt-4 text-foreground"
                onClick={() => setProverb((i) => another(i, proverbs.length))}
              >
                <Shuffle className="size-4" /> Another proverb
              </button>
            </div>
          )}
        </div>
      </div>

      <Dialog open={arranging} onOpenChange={setArranging}>
        <DialogContent className="bg-card">
          <DialogHeader>
            <DialogTitle className="hand text-2xl">Choose widgets</DialogTitle>
            <DialogDescription className="text-base">
              Your task list always stays.
            </DialogDescription>
          </DialogHeader>
          <div>
            {widgets.map((w) => (
              <label
                key={w.id}
                className="flex min-h-11 items-center justify-between text-lg"
              >
                {w.name}
                <Switch
                  checked={shows(w.id)}
                  onCheckedChange={(on) =>
                    hiddenWidgets.set((all) =>
                      on ? all.filter((id) => id !== w.id) : [...all, w.id],
                    )
                  }
                />
              </label>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

function Card({ children, order }: { children: ReactNode; order: number }) {
  return (
    <section
      className="paper arrive p-5"
      style={{ '--i': order } as CSSProperties}
    >
      {children}
    </section>
  )
}

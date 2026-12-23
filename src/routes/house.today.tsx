import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Backdrop } from '@/components/hq/backdrop'
import { StickerImage, Tape, TornPaper } from '@/components/hq/paper'
import { PlanList } from '@/components/hq/plan-list'
import { StickerBoard } from '@/components/hq/sticker-board'
import { ProgressTiles, QuickAdd, TaskList } from '@/components/hq/tasks'
import { addDays, friendlyDay, longDate, todayIso } from '@/lib/dates'
import { dayNotes, plans, plansFor, tasks, tasksFor } from '@/lib/house-data'

export const Route = createFileRoute('/house/today')({
  component: DailyPlanner,
})

function DailyPlanner() {
  const [day, setDay] = useState(todayIso)
  const dayTasks = tasksFor(tasks.useStore(), day)
  const dayPlans = plansFor(plans.useStore(), day)
  const isToday = day === todayIso()

  return (
    <>
      <Backdrop day="citrus" night="night-street" position="65% 50%" />
      <div className="flex flex-wrap items-center gap-3">
        <div className="label-strip -rotate-1 px-5 py-3">
          <h1 className="text-4xl leading-none font-extrabold sm:text-5xl">
            {friendlyDay(day)}
          </h1>
          <p className="mt-1 text-lg">{longDate(day)}</p>
        </div>
        <div className="flex items-center rounded-full bg-card p-1 shadow-[var(--paper-shadow)]">
          <button
            type="button"
            className="icon-btn"
            aria-label="Day before"
            onClick={() => setDay((d) => addDays(d, -1))}
          >
            <ChevronLeft className="size-6" />
          </button>
          <button
            type="button"
            className="tap h-11 cursor-pointer rounded-full px-3 font-bold hover:bg-accent disabled:cursor-default disabled:opacity-50"
            disabled={isToday}
            onClick={() => setDay(todayIso())}
          >
            Today
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="Day after"
            onClick={() => setDay((d) => addDays(d, 1))}
          >
            <ChevronRight className="size-6" />
          </button>
        </div>
      </div>

      <div className="mt-8 grid items-start gap-7 md:grid-cols-[1.2fr_1fr]">
        <TornPaper tape="lemon" wrapClassName="min-w-0">
          <h2 className="text-2xl font-extrabold">To do</h2>
          <TaskList
            tasks={dayTasks}
            empty="An empty list. Add something, or don’t."
          />
          <QuickAdd key={day} date={day} />
          {dayTasks.length > 0 && isToday && (
            <div className="mt-5">
              <ProgressTiles tasks={dayTasks} />
            </div>
          )}
        </TornPaper>
        <section className="paper min-w-0 p-5">
          <StickerImage
            id="s2-4"
            className="absolute -top-7 right-3 size-20 rotate-6"
          />
          <h2 className="mb-3 text-2xl font-extrabold">By the clock</h2>
          <PlanList plans={dayPlans} date={day} />
        </section>
        <DayNotes key={day} day={day} />
      </div>
    </>
  )
}

function DayNotes({ day }: { day: string }) {
  const text = dayNotes.useStore()[day] ?? ''
  const [selected, setSelected] = useState<string | null>(null)
  return (
    <section className="paper p-5 md:col-span-2">
      <Tape kind="tile" className="-top-3 left-10 -rotate-2" />
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <h2 id="notes-title" className="text-2xl font-extrabold">
          Notes
        </h2>
        <p className="text-muted-foreground">
          Saves as you type, in this browser
        </p>
      </div>
      <StickerBoard
        page={`today:${day}`}
        selected={selected}
        onSelect={setSelected}
        className="rounded-xl"
      >
        <textarea
          aria-labelledby="notes-title"
          placeholder="Anything at all…"
          value={text}
          onFocus={() => setSelected(null)}
          onChange={(e) => {
            const value = e.target.value
            dayNotes.set((all) => ({ ...all, [day]: value }))
          }}
          className="ruled tap block min-h-72 w-full resize-y rounded-xl bg-transparent px-3 text-[1.125rem] outline-none focus-visible:outline-2 focus-visible:outline-ring"
        />
      </StickerBoard>
    </section>
  )
}

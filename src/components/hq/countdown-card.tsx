import { useEffect, useState, type FormEvent } from 'react'
import { Pencil } from 'lucide-react'
import { StickerImage } from '@/components/hq/paper'
import { fromIso, longDate } from '@/lib/dates'
import { countdown } from '@/lib/house-data'

export function CountdownCard() {
  const value = countdown.useStore()
  const [draft, setDraft] = useState<typeof value | null>(null)
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  function submit(e: FormEvent) {
    e.preventDefault()
    if (!draft?.title.trim() || !draft.date) return
    countdown.set({ ...draft, title: draft.title.trim() })
    setDraft(null)
  }

  if (draft) {
    return (
      <form onSubmit={submit} className="flex flex-col gap-3">
        <label>
          <span className="font-medium">Counting down to</span>
          <input
            className="field"
            required
            autoFocus
            maxLength={60}
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
          />
        </label>
        <label>
          <span className="font-medium">Date</span>
          <input
            className="field"
            type="date"
            required
            value={draft.date}
            onChange={(e) => setDraft({ ...draft, date: e.target.value })}
          />
        </label>
        <div className="flex gap-3">
          <button type="submit" className="btn btn-main">
            Save
          </button>
          <button
            type="button"
            className="btn btn-quiet"
            onClick={() => setDraft(null)}
          >
            Cancel
          </button>
        </div>
      </form>
    )
  }

  const left = Math.max(
    0,
    Math.floor((fromIso(value.date).getTime() - now) / 1000),
  )
  const parts = [
    [Math.floor(left / 86400), 'days'],
    [Math.floor(left / 3600) % 24, 'hrs'],
    [Math.floor(left / 60) % 60, 'min'],
    [left % 60, 'sec'],
  ] as const
  return (
    <div>
      <div className="flex items-start gap-3">
        <StickerImage id="s5-4" className="sway -mt-1 size-16 flex-none" />
        <div className="min-w-0 flex-1">
          <h2 className="text-xl leading-tight font-bold break-words">
            {value.title}
          </h2>
          <p className="text-muted-foreground">{longDate(value.date)}</p>
        </div>
        <button
          type="button"
          className="icon-btn -mt-2 -mr-2"
          aria-label="Edit countdown"
          onClick={() => setDraft(value)}
        >
          <Pencil className="size-4.5" />
        </button>
      </div>
      {left > 0 ? (
        <div role="timer" className="mt-3 grid grid-cols-4 gap-2 text-center">
          {parts.map(([number, unit]) => (
            <div
              key={unit}
              className="rounded-xl bg-[var(--cobalt)] py-2 text-[#fffaf0]"
            >
              <span className="hand block text-2xl leading-none font-extrabold tabular-nums">
                {number}
              </span>
              {unit}
            </div>
          ))}
        </div>
      ) : (
        <p className="hand mt-3 rounded-xl bg-[var(--lemon)] p-3 text-center text-xl font-bold text-[var(--ink)]">
          It’s here!
        </p>
      )}
    </div>
  )
}

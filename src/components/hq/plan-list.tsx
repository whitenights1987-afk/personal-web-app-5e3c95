import { useState, type FormEvent } from 'react'
import { Plus } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import type { Plan } from '@/content/fixtures'
import { removePlan, savePlan } from '@/lib/house-data'
import { cn } from '@/lib/utils'

type Draft = Omit<Plan, 'id'> & { id?: string }

/** Appointments and time blocks for one day, in order. */
export function PlanList({ plans, date }: { plans: Plan[]; date: string }) {
  const [draft, setDraft] = useState<Draft | null>(null)
  return (
    <>
      {plans.length === 0 && (
        <p className="py-3 text-muted-foreground">
          Nothing at a fixed time. The day is wide open.
        </p>
      )}
      <ol className="flex flex-col gap-2">
        {plans.map((plan) => (
          <li key={plan.id}>
            <button
              type="button"
              onClick={() => setDraft(plan)}
              aria-label={`Edit ${plan.title}, ${plan.start} to ${plan.end}`}
              className={cn(
                'tap grid w-full cursor-pointer grid-cols-[3.4rem_1fr] items-center gap-3 rounded-2xl border-2 px-3 py-2 text-left hover:bg-accent',
                plan.kind === 'block'
                  ? 'border-dashed border-input'
                  : 'border-transparent bg-muted',
              )}
            >
              <span className="hand leading-tight font-bold tabular-nums">
                {plan.start}
                <span className="block text-sm font-normal text-muted-foreground">
                  {plan.end}
                </span>
              </span>
              <span className="min-w-0 leading-snug font-medium break-words">
                {plan.title}
                <span className="block text-[0.95rem] font-normal text-muted-foreground">
                  {plan.kind === 'block' ? 'Time block' : 'Appointment'}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ol>
      <button
        type="button"
        className="btn btn-quiet mt-3"
        onClick={() =>
          setDraft({
            title: '',
            date,
            start: '14:00',
            end: '15:00',
            kind: 'appointment',
          })
        }
      >
        <Plus className="size-5" /> Add a time
      </button>
      {draft && (
        <PlanDialog
          key={draft.id ?? 'new'}
          initial={draft}
          onClose={() => setDraft(null)}
        />
      )}
    </>
  )
}

function PlanDialog({
  initial,
  onClose,
}: {
  initial: Draft
  onClose: () => void
}) {
  const [draft, setDraft] = useState(initial)
  const backwards = draft.end <= draft.start
  function submit(e: FormEvent) {
    e.preventDefault()
    if (!draft.title.trim() || backwards) return
    savePlan({ ...draft, title: draft.title.trim() })
    onClose()
  }
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90svh] overflow-y-auto bg-card">
        <DialogHeader>
          <DialogTitle className="hand text-2xl">
            {initial.id ? 'Edit time' : 'Add a time'}
          </DialogTitle>
          <DialogDescription className="sr-only">
            An appointment or a block of time.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="flex min-w-0 flex-col gap-3">
          <label>
            <span className="font-medium">What</span>
            <input
              className="field"
              required
              maxLength={120}
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            />
          </label>
          <div role="group" aria-label="Kind" className="flex gap-2">
            {(['appointment', 'block'] as const).map((kind) => (
              <button
                key={kind}
                type="button"
                aria-pressed={draft.kind === kind}
                onClick={() => setDraft({ ...draft, kind })}
                className={cn(
                  'tap min-h-11 flex-1 cursor-pointer rounded-full border-2 font-medium',
                  draft.kind === kind
                    ? 'border-foreground bg-accent'
                    : 'border-transparent bg-muted',
                )}
              >
                {kind === 'block' ? 'Time block' : 'Appointment'}
              </button>
            ))}
          </div>
          <label>
            <span className="font-medium">Day</span>
            <input
              className="field"
              type="date"
              required
              value={draft.date}
              onChange={(e) => setDraft({ ...draft, date: e.target.value })}
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="min-w-0">
              <span className="font-medium">From</span>
              <input
                className="field"
                type="time"
                required
                value={draft.start}
                onChange={(e) => setDraft({ ...draft, start: e.target.value })}
              />
            </label>
            <label className="min-w-0">
              <span className="font-medium">Until</span>
              <input
                className="field"
                type="time"
                required
                aria-invalid={backwards}
                value={draft.end}
                onChange={(e) => setDraft({ ...draft, end: e.target.value })}
              />
            </label>
          </div>
          {backwards && (
            <p role="alert" className="text-destructive dark:text-[#ff9a9a]">
              The end needs to be later than the start.
            </p>
          )}
          <div className="flex justify-between gap-3 pt-1">
            {initial.id ? (
              <button
                type="button"
                className="btn btn-quiet"
                onClick={() => {
                  removePlan(initial.id!)
                  onClose()
                }}
              >
                Delete
              </button>
            ) : (
              <button type="button" className="btn btn-quiet" onClick={onClose}>
                Cancel
              </button>
            )}
            <button type="submit" className="btn btn-main">
              Save
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

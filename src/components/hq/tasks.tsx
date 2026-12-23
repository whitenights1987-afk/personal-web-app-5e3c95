import { useState, type FormEvent } from 'react'
import { NotebookPen, Pencil } from 'lucide-react'
import { celebrate } from '@/components/hq/celebrations'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import type { Priority, Task } from '@/content/fixtures'
import { friendlyDay, todayIso } from '@/lib/dates'
import { addTask, removeTask, saveTask, setTaskDone } from '@/lib/house-data'
import { cn } from '@/lib/utils'

export const priorities: { id: Priority; name: string; color: string }[] = [
  { id: 'must', name: 'Must', color: 'var(--bougainvillea)' },
  { id: 'should', name: 'Should', color: 'var(--tangerine)' },
  { id: 'could', name: 'Could', color: 'var(--turquoise)' },
]
const rank = (p: Priority) => priorities.findIndex((x) => x.id === p)

export function TaskList({ tasks, empty }: { tasks: Task[]; empty: string }) {
  const [editing, setEditing] = useState<Task | null>(null)
  const sorted = [...tasks].sort(
    (a, b) =>
      Number(a.done) - Number(b.done) || rank(a.priority) - rank(b.priority),
  )
  return (
    <>
      {sorted.length === 0 && (
        <p className="py-3 text-muted-foreground">{empty}</p>
      )}
      <ul className="divide-y divide-dashed divide-input">
        {sorted.map((task) => {
          const priority = priorities[rank(task.priority)]
          return (
            <li key={task.id} className="flex items-center gap-1">
              <button
                type="button"
                role="checkbox"
                aria-checked={task.done}
                aria-label={task.title}
                className="tap flex min-h-13 min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-xl py-2 text-left"
                onClick={(e) => {
                  const box = e.currentTarget.getBoundingClientRect()
                  setTaskDone(task.id, !task.done)
                  if (!task.done)
                    celebrate(box.left + 16, box.top + box.height / 2)
                }}
              >
                <span className="tile-check">
                  <span />
                </span>
                <span className="min-w-0">
                  <span
                    className={cn(
                      'block leading-snug font-medium break-words',
                      task.done &&
                        'text-muted-foreground line-through decoration-2',
                    )}
                  >
                    {task.title}
                  </span>
                  <span className="flex flex-wrap items-center gap-x-2 text-[0.95rem] leading-snug text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        aria-hidden
                        className="size-2.5 rounded-full"
                        style={{ background: priority.color }}
                      />
                      {priority.name}
                    </span>
                    {!task.done && task.date < todayIso() && (
                      <span>from {friendlyDay(task.date)}</span>
                    )}
                    {task.notes && (
                      <NotebookPen className="size-4" aria-label="Has notes" />
                    )}
                  </span>
                </span>
              </button>
              <button
                type="button"
                className="icon-btn"
                aria-label={`Edit ${task.title}`}
                onClick={() => setEditing(task)}
              >
                <Pencil className="size-4.5" />
              </button>
            </li>
          )
        })}
      </ul>
      {editing && (
        <TaskDialog
          key={editing.id}
          task={editing}
          onClose={() => setEditing(null)}
        />
      )}
    </>
  )
}

export function QuickAdd({ date }: { date: string }) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<Priority>('should')
  function submit(e: FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    addTask({ title: title.trim(), notes: '', date, priority })
    setTitle('')
  }
  return (
    <form
      onSubmit={submit}
      className="mt-3 flex flex-col gap-2 rounded-2xl bg-muted p-3"
    >
      <div className="flex gap-2">
        <input
          className="field min-w-0"
          aria-label="New task"
          placeholder="Add a task"
          value={title}
          maxLength={140}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit" className="btn btn-main" disabled={!title.trim()}>
          Add
        </button>
      </div>
      <PriorityPicker value={priority} onChange={setPriority} />
    </form>
  )
}

function PriorityPicker({
  value,
  onChange,
}: {
  value: Priority
  onChange: (p: Priority) => void
}) {
  return (
    <div role="group" aria-label="Priority" className="flex gap-1.5">
      {priorities.map((p) => (
        <button
          key={p.id}
          type="button"
          aria-pressed={value === p.id}
          onClick={() => onChange(p.id)}
          className={cn(
            'tap flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border-2 font-medium',
            value === p.id
              ? 'border-foreground bg-card'
              : 'border-transparent hover:bg-accent',
          )}
        >
          <span
            aria-hidden
            className="size-3 rounded-full"
            style={{ background: p.color }}
          />
          {p.name}
        </button>
      ))}
    </div>
  )
}

function TaskDialog({ task, onClose }: { task: Task; onClose: () => void }) {
  const [draft, setDraft] = useState(task)
  function submit(e: FormEvent) {
    e.preventDefault()
    if (!draft.title.trim()) return
    saveTask({ ...draft, title: draft.title.trim() })
    onClose()
  }
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90svh] overflow-y-auto bg-card">
        <DialogHeader>
          <DialogTitle className="hand text-2xl">Edit task</DialogTitle>
          <DialogDescription className="sr-only">
            Change the title, day, priority, or notes.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="flex min-w-0 flex-col gap-3">
          <label>
            <span className="font-medium">Task</span>
            <input
              className="field"
              required
              maxLength={140}
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            />
          </label>
          <PriorityPicker
            value={draft.priority}
            onChange={(priority) => setDraft({ ...draft, priority })}
          />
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
          <label>
            <span className="font-medium">Notes</span>
            <textarea
              className="field min-h-28"
              value={draft.notes}
              onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
            />
          </label>
          <div className="flex justify-between gap-3 pt-1">
            <button
              type="button"
              className="btn btn-quiet"
              onClick={() => {
                removeTask(task.id)
                onClose()
              }}
            >
              Delete
            </button>
            <button type="submit" className="btn btn-main">
              Save
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

/** One tile per task; finishing a task paints its tile. */
export function ProgressTiles({ tasks }: { tasks: Task[] }) {
  const done = tasks.filter((t) => t.done).length
  if (!tasks.length) return null
  return (
    <div>
      <p className="font-medium">
        {done === tasks.length
          ? 'The whole row is painted.'
          : `${done} of ${tasks.length} tiles painted today`}
      </p>
      <div aria-hidden className="mt-2 flex flex-wrap gap-1">
        {tasks.map((_, i) => (
          <span
            key={i}
            className="tile-check"
            data-on={i < done}
            style={{ width: '2.6rem', height: '2.6rem' }}
          >
            <span />
          </span>
        ))}
      </div>
    </div>
  )
}

import {
  sampleCountdown,
  samplePlans,
  sampleTasks,
  type Countdown,
  type Plan,
  type Task,
} from '@/content/fixtures'
import { todayIso } from '@/lib/dates'
import { createStore, newId } from '@/lib/local-store'

export const tasks = createStore<Task[]>('tasks', sampleTasks)
export const plans = createStore<Plan[]>('plans', samplePlans)
export const countdown = createStore<Countdown>('countdown', sampleCountdown)
export const dayNotes = createStore<Record<string, string>>(
  'day-notes',
  () => ({}),
)
export const hiddenWidgets = createStore<string[]>('hidden-widgets', () => [])

/** Unfinished tasks from earlier days roll into today, without comment. */
export function tasksFor(all: Task[], day: string) {
  const today = todayIso()
  return all.filter(
    (t) => t.date === day || (day === today && t.date < today && !t.done),
  )
}

export const plansFor = (all: Plan[], day: string) =>
  all
    .filter((p) => p.date === day)
    .sort((a, b) => a.start.localeCompare(b.start))

export function addTask(task: Omit<Task, 'id' | 'done'>) {
  tasks.set((all) => [...all, { ...task, id: newId(), done: false }])
}

export function saveTask(task: Task) {
  tasks.set((all) => all.map((t) => (t.id === task.id ? task : t)))
}

export function setTaskDone(id: string, done: boolean) {
  // A carried-over task belongs to the day it was finished.
  const today = todayIso()
  tasks.set((all) =>
    all.map((t) =>
      t.id === id
        ? { ...t, done, date: done && t.date < today ? today : t.date }
        : t,
    ),
  )
}

export function removeTask(id: string) {
  tasks.set((all) => all.filter((t) => t.id !== id))
}

export function savePlan(plan: Omit<Plan, 'id'> & { id?: string }) {
  plans.set((all) =>
    plan.id
      ? all.map((p) => (p.id === plan.id ? { ...plan, id: p.id } : p))
      : [...all, { ...plan, id: newId() }],
  )
}

export function removePlan(id: string) {
  plans.set((all) => all.filter((p) => p.id !== id))
}

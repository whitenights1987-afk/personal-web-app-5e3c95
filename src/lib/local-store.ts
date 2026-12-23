import { useSyncExternalStore } from 'react'
import { toast } from 'sonner'

/**
 * Preview-only persistence: each store is one localStorage key on this device.
 * Phase 2 replaces this file with account-backed storage; components only use
 * `useStore()` and `set()`, so they should not need to change.
 */
const PREFIX = 'mlhq:'
const resetters = new Set<() => void>()

export function createStore<T>(key: string, seed: () => T) {
  const storageKey = PREFIX + key
  const listeners = new Set<() => void>()
  let value: T | undefined
  let serverValue: T | undefined

  const notify = () => listeners.forEach((listener) => listener())

  function get(): T {
    if (value === undefined) {
      try {
        const saved = localStorage.getItem(storageKey)
        value = saved === null ? seed() : (JSON.parse(saved) as T)
      } catch {
        value = seed()
      }
    }
    return value
  }

  function set(next: T | ((current: T) => T)) {
    value =
      typeof next === 'function' ? (next as (current: T) => T)(get()) : next
    try {
      localStorage.setItem(storageKey, JSON.stringify(value))
    } catch {
      toast.error('This browser would not save that change.', {
        id: 'save-failed',
        description: 'It stays on screen until you close or refresh the page.',
      })
    }
    notify()
  }

  function onStorage(event: StorageEvent) {
    if (event.key === storageKey || event.key === null) {
      value = undefined
      notify()
    }
  }

  function subscribe(listener: () => void) {
    if (listeners.size === 0) window.addEventListener('storage', onStorage)
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
      if (listeners.size === 0) window.removeEventListener('storage', onStorage)
    }
  }

  resetters.add(() => {
    try {
      localStorage.removeItem(storageKey)
    } catch {
      // Nothing was stored if storage is unavailable.
    }
    value = undefined
    notify()
  })

  const getServer = () => (serverValue ??= seed())
  const useStore = () => useSyncExternalStore(subscribe, get, getServer)

  return { get, set, useStore }
}

/** Clears every store on this device and brings the sample data back. */
export function resetHouse() {
  resetters.forEach((reset) => reset())
}

export const newId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 8)

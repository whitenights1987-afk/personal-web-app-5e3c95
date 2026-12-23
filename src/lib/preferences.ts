import { useSyncExternalStore } from 'react'

const listeners = new Set<() => void>()
const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
const remember = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value)
  } catch {
    // The choice still applies until the page is closed.
  }
  listeners.forEach((listener) => listener())
}

/** Runs in <head> before first paint so the page never flashes the wrong theme. */
export const preferencesScript = `try{var d=document.documentElement,t=localStorage.getItem('mlhq-theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))d.classList.add('dark');if(localStorage.getItem('mlhq-motion')==='calm')d.dataset.motion='calm'}catch(e){}`

export const useDark = () =>
  useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains('dark'),
    () => false,
  )

export function setDark(dark: boolean) {
  document.documentElement.classList.toggle('dark', dark)
  remember('mlhq-theme', dark ? 'dark' : 'light')
}

export const useCalm = () =>
  useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.motion === 'calm',
    () => false,
  )

export function setCalm(calm: boolean) {
  if (calm) document.documentElement.dataset.motion = 'calm'
  else delete document.documentElement.dataset.motion
  remember('mlhq-motion', calm ? 'calm' : 'full')
}

/** True when either the app setting or the operating system asks for less motion. */
export const prefersCalm = () =>
  document.documentElement.dataset.motion === 'calm' ||
  matchMedia('(prefers-reduced-motion: reduce)').matches

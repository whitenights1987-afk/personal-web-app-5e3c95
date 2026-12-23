import { Moon, Sun } from 'lucide-react'
import { setDark, useDark } from '@/lib/preferences'
import { cn } from '@/lib/utils'

export function ThemeButton({ className }: { className?: string }) {
  const dark = useDark()
  return (
    <button
      type="button"
      className={cn('icon-btn', className)}
      onClick={() => setDark(!dark)}
      aria-label={dark ? 'Switch to daylight' : 'Switch to night'}
    >
      <Moon className="size-5 dark:hidden" />
      <Sun className="hidden size-5 dark:block" />
    </button>
  )
}

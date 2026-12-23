import { Pause, Play, SkipBack, SkipForward, Volume2 } from 'lucide-react'
import {
  changeStation,
  setVolume,
  stations,
  toggleRadio,
  useRadio,
} from '@/lib/radio'
import { cn } from '@/lib/utils'

function Reel() {
  return (
    <svg viewBox="0 0 48 48" className="reel size-11" aria-hidden>
      <circle
        cx="24"
        cy="24"
        r="21"
        fill="#fffaf0"
        stroke="#1c2a4d"
        strokeWidth="3"
      />
      {[0, 60, 120, 180, 240, 300].map((turn) => (
        <rect
          key={turn}
          x="22"
          y="8"
          width="4"
          height="8"
          rx="1.5"
          fill="#1c2a4d"
          transform={`rotate(${turn} 24 24)`}
        />
      ))}
      <circle cx="24" cy="24" r="5" fill="#ee7b22" />
    </svg>
  )
}

/** Cassette player for the built-in radio. */
export function Radio({ className }: { className?: string }) {
  const { playing, station, volume, error } = useRadio()
  const { name, note } = stations[station]
  return (
    <div
      data-playing={playing}
      className={cn(
        'rounded-[1.4rem] bg-[#1b8f93] p-3 text-[#1c2a4d] shadow-[inset_0_-6px_0_rgb(0_0_0/0.18),var(--paper-shadow)]',
        className,
      )}
    >
      <div className="rounded-xl bg-[#fffaf0] px-4 pt-2 pb-3">
        <p className="hand truncate text-lg font-bold" aria-live="polite">
          {name}
        </p>
        <p className="truncate text-[0.95rem] leading-tight">{note}</p>
        <div className="mt-2 flex items-center justify-center gap-6 rounded-full bg-[#ee7b22] py-1.5">
          <Reel />
          <div className="h-6 w-12 rounded bg-[#1c2a4d]" />
          <Reel />
        </div>
      </div>
      <div className="mt-2 flex items-center gap-1 text-[#fffaf0]">
        <button
          type="button"
          className="icon-btn hover:bg-black/20"
          onClick={() => changeStation(-1)}
          aria-label="Previous station"
        >
          <SkipBack className="size-5" />
        </button>
        <button
          type="button"
          className="icon-btn bg-[#f7d154] text-[#1c2a4d] hover:bg-[#fbe08a]"
          onClick={() => void toggleRadio()}
          aria-label={playing ? 'Pause' : 'Play'}
        >
          {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
        </button>
        <button
          type="button"
          className="icon-btn hover:bg-black/20"
          onClick={() => changeStation(1)}
          aria-label="Next station"
        >
          <SkipForward className="size-5" />
        </button>
        <label className="ml-auto flex min-w-0 flex-1 items-center gap-2 pr-1 pl-2">
          <Volume2 className="size-5 flex-none" aria-hidden />
          <span className="sr-only">Volume</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="h-11 w-full min-w-0 accent-[#f7d154]"
          />
        </label>
      </div>
      {error && (
        <p role="alert" className="px-2 pb-1 text-[#fffaf0]">
          This browser blocked the sound. Check that the tab is not muted, then
          press play again.
        </p>
      )}
    </div>
  )
}

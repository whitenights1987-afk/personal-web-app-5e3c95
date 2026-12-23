import { useEffect, useRef, useState } from 'react'
import { ballAnswers } from '@/content/fixtures'
import { prefersCalm } from '@/lib/preferences'
import { cn } from '@/lib/utils'

export function MagicBall() {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [shaking, setShaking] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  function shake() {
    if (shaking) return
    setShaking(true)
    timer.current = window.setTimeout(
      () => {
        const others = ballAnswers.filter((a) => a !== answer)
        setAnswer(others[Math.floor(Math.random() * others.length)])
        setShaking(false)
      },
      prefersCalm() ? 0 : 850,
    )
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        shake()
      }}
      className="flex flex-col items-center gap-4"
    >
      <button
        type="submit"
        aria-label="Shake the ball"
        className={cn(
          'tap grid size-52 cursor-pointer place-items-center rounded-full bg-[radial-gradient(circle_at_32%_24%,#5f7bd0,#22357c_38%,#101b44_78%)] shadow-[0_22px_24px_-14px_rgb(10_15_40/0.7)]',
          shaking && 'shaking',
        )}
      >
        <span className="grid size-28 place-items-center rounded-full bg-[#0b1230] shadow-[inset_0_4px_10px_rgb(0_0_0/0.8)]">
          {answer && !shaking ? (
            <span className="hand arrive grid size-24 place-items-center rounded-full bg-[#1f47b0] px-2 text-center text-[0.9rem] leading-tight font-semibold text-[#fffaf0]">
              {answer}
            </span>
          ) : (
            <span className="hand text-5xl font-extrabold text-[#fffaf0]">
              8
            </span>
          )}
        </span>
      </button>
      <p className="sr-only" aria-live="polite">
        {shaking ? '' : answer}
      </p>
      <label className="w-full max-w-sm">
        <span className="mb-1 block font-medium">Your question</span>
        <input
          className="field"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Should I get the third coffee?"
          maxLength={120}
        />
      </label>
      <button type="submit" className="btn btn-main">
        Shake it
      </button>
    </form>
  )
}

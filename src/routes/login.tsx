import type { FormEvent } from 'react'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import { Backdrop } from '@/components/hq/backdrop'
import { StickerImage, TornPaper } from '@/components/hq/paper'
import { ThemeButton } from '@/components/hq/theme-button'

export const Route = createFileRoute('/login')({
  head: () => ({ meta: [{ title: 'The private door | My Little HQ' }] }),
  component: Login,
})

/**
 * VISUAL PREVIEW ONLY. This form authenticates nobody and protects nothing.
 * Phase 2 replaces `enter` with a real login and guards /house on the server.
 */
function Login() {
  const navigate = useNavigate()
  function enter(e: FormEvent) {
    e.preventDefault()
    void navigate({ to: '/house' })
  }
  return (
    <>
      <Backdrop day="balcony" night="night-street" position="28% 50%" />
      <main className="mx-auto flex min-h-svh max-w-md flex-col justify-center gap-4 px-4 py-6">
        <div className="flex items-center justify-between">
          <Link to="/porch" className="btn btn-quiet bg-card">
            <ArrowLeft className="size-5" /> Porch
          </Link>
          <ThemeButton className="bg-card" />
        </div>
        {/* The snail sits outside the paper: the torn edge is a mask and would crop it. */}
        <div className="relative mt-14">
          <TornPaper tape="tile" className="p-6 pb-10 sm:p-8 sm:pb-12">
            <h1 className="mt-3 text-4xl leading-none font-extrabold">
              Home again?
            </h1>
            <p className="mt-2 text-lg">
              My Little Spotaya, the private house.
            </p>
            <form
              onSubmit={enter}
              autoComplete="off"
              className="mt-5 flex flex-col gap-3"
            >
              <label>
                <span className="font-medium">Email</span>
                <input className="field" type="email" autoComplete="off" />
              </label>
              <label>
                <span className="font-medium">Password</span>
                <input className="field" type="password" autoComplete="off" />
              </label>
              <p className="rounded-xl bg-[var(--lemon)] px-4 py-3 leading-snug text-[var(--ink)]">
                <strong>This lock is only painted on for now.</strong> You can
                leave both fields empty. Nothing is checked, sent, or saved, so
                please don’t keep anything private inside yet.
              </p>
              <button type="submit" className="btn btn-main mt-1 text-lg">
                Walk into the preview
              </button>
            </form>
          </TornPaper>
          <StickerImage
            id="s1-6"
            className="absolute -top-20 right-4 size-32"
          />
        </div>
      </main>
    </>
  )
}

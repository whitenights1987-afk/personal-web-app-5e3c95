import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { DoorOpen, Menu } from 'lucide-react'
import { StickerImage } from '@/components/hq/paper'
import { ThemeButton } from '@/components/hq/theme-button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Switch } from '@/components/ui/switch'
import { houseMap } from '@/content/rooms'
import { resetHouse } from '@/lib/local-store'
import { setCalm, setDark, useCalm, useDark } from '@/lib/preferences'

function NavContents({ onNavigate }: { onNavigate?: () => void }) {
  const dark = useDark()
  const calm = useCalm()
  const [confirming, setConfirming] = useState(false)
  return (
    <div className="flex flex-col gap-4">
      <nav aria-label="Rooms" className="flex flex-col gap-3">
        {houseMap.map((section) => (
          <div
            key={section.name}
            className="border-l-[6px] pl-3"
            style={{ borderColor: section.color }}
          >
            <h2 className="text-lg font-bold">{section.name}</h2>
            <ul>
              {section.rooms.map((room) => (
                <li key={room.name}>
                  {room.to ? (
                    <Link
                      to={room.to}
                      activeOptions={{ exact: true }}
                      onClick={onNavigate}
                      className="tap -ml-2 flex min-h-11 items-center rounded-xl px-2 font-bold hover:bg-accent"
                      activeProps={{
                        className:
                          'bg-[var(--lemon)] text-[var(--ink)] hover:bg-[var(--lemon)]',
                      }}
                    >
                      {room.name}
                    </Link>
                  ) : (
                    <span className="flex items-baseline justify-between gap-2 py-0.5 text-muted-foreground">
                      {room.name}
                      <span className="text-sm whitespace-nowrap">
                        Phase {room.phase}
                      </span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="flex flex-col gap-1 border-t border-dashed border-input pt-3">
        <label className="flex min-h-11 items-center justify-between font-medium">
          Night mode
          <Switch checked={dark} onCheckedChange={setDark} />
        </label>
        <label className="flex min-h-11 items-center justify-between font-medium">
          Calmer motion
          <Switch checked={calm} onCheckedChange={setCalm} />
        </label>
        <button
          type="button"
          className="btn btn-quiet mt-1"
          onClick={() => setConfirming(true)}
        >
          Start over with samples
        </button>
        <Link to="/porch" className="btn btn-quiet mt-1" onClick={onNavigate}>
          <DoorOpen className="size-5" /> Back to the porch
        </Link>
        <p className="mt-2 text-[0.95rem] leading-snug text-muted-foreground">
          Preview: changes are kept in this browser only. Clearing browser data
          erases them, and anyone using this device can read them. Accounts and
          a private database come in Phase 2.
        </p>
      </div>
      <Dialog open={confirming} onOpenChange={setConfirming}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="hand text-2xl">Start over?</DialogTitle>
            <DialogDescription className="text-base">
              This erases the tasks, plans, notes, and stickers you changed in
              this browser and brings the samples back. It can’t be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-wrap justify-end gap-3">
            <button
              type="button"
              className="btn btn-quiet"
              onClick={() => setConfirming(false)}
            >
              Keep my changes
            </button>
            <button
              type="button"
              className="btn btn-main"
              onClick={() => {
                resetHouse()
                setConfirming(false)
                onNavigate?.()
              }}
            >
              Erase and start over
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

const Wordmark = () => (
  <Link to="/house" className="tap flex min-h-11 items-center gap-2 rounded-xl">
    <StickerImage id="s1-6" className="size-10" />
    <span className="hand text-xl leading-none font-extrabold">
      My Little Spotaya
    </span>
  </Link>
)

export function MobileBar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="paper sticky top-2 z-30 mx-3 mt-2 flex items-center justify-between px-1.5 py-1 lg:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger className="icon-btn" aria-label="Open the house map">
          <Menu className="size-6" />
        </SheetTrigger>
        <SheetContent
          side="left"
          className="w-[86%] gap-3 overflow-y-auto border-0 bg-card p-5"
        >
          <SheetTitle className="hand text-2xl font-extrabold">
            House map
          </SheetTitle>
          <SheetDescription className="sr-only">
            Rooms in the private house, and display settings.
          </SheetDescription>
          <NavContents onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
      <Wordmark />
      <ThemeButton />
    </header>
  )
}

export function SideBar() {
  return (
    <aside className="paper sticky top-5 hidden max-h-[calc(100svh-2.5rem)] w-68 flex-none self-start overflow-y-auto p-5 lg:block">
      <div className="mb-4">
        <Wordmark />
      </div>
      <NavContents />
    </aside>
  )
}

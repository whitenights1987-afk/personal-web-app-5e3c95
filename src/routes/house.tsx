import { createFileRoute, Outlet } from '@tanstack/react-router'
import { Celebrations } from '@/components/hq/celebrations'
import { MobileBar, SideBar } from '@/components/hq/house-nav'

/**
 * Shell for the private house. Rendered in the browser only, because the preview
 * reads this device's storage. NOT access-controlled yet: see PLAN.md, milestone 2.
 */
export const Route = createFileRoute('/house')({
  ssr: false,
  head: () => ({
    meta: [
      { title: 'My Little Spotaya' },
      { name: 'robots', content: 'noindex' },
    ],
  }),
  pendingComponent: Opening,
  component: House,
})

function Opening() {
  return (
    <p className="hand grid min-h-svh place-items-center text-2xl font-bold">
      Finding the keys…
    </p>
  )
}

function House() {
  return (
    <>
      <MobileBar />
      <div className="mx-auto flex max-w-[84rem] gap-7 lg:p-5">
        <SideBar />
        <main className="min-w-0 flex-1 px-3 pt-6 pb-16 sm:px-5 lg:px-0 lg:pt-3">
          <Outlet />
        </main>
      </div>
      <Celebrations />
    </>
  )
}

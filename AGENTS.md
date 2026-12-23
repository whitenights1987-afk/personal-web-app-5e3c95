# AGENTS.md

My Little HQ: a public porch (`/`, `/porch`, `/login`) and a private house (`/house/*`). **Read `PLAN.md` first and continue from the next milestone.**

## State of things

- `/login` authenticates nobody and `/house` is not access-controlled. Do not describe it as private until milestone 2 is built and tested.
- All data is sample content plus localStorage edits. There is no backend.
- The owner does not want the site made public without explicit approval.

## Where things are

| Path | What |
| --- | --- |
| `src/routes` | Pages. `house.tsx` is the private shell, `ssr: false` because it reads device storage |
| `src/components/hq` | Product components |
| `src/components/ui` | shadcn/ui primitives, restyled through theme variables |
| `src/content/fixtures.ts` | All invented sample content |
| `src/content/stickers.ts` | Packs. Ids match `public/stickers/<id>.webp` |
| `src/content/rooms.ts` | Map of all 21 pages, used by the navigation. Give a room a `to` when it is built |
| `src/lib/local-store.ts` | `createStore(key, seed)`: the only persistence layer. Swap this for the database |
| `src/lib/house-data.ts`, `sticker-data.ts` | Stores and the actions that change them |
| `src/lib/radio.ts` | One shared Web Audio player, so music continues between pages |
| `src/scrapbook.css` | Paper, tape, buttons, backdrops, door, animation |

## Conventions and decisions

- `scrapbook.css` is imported into the `components` layer so Tailwind utilities can override it. Keep it there.
- Text never sits directly on a photograph. Use `.paper`, `TornPaper`, or `.label-strip`.
- `.torn` uses a mask, which crops anything overhanging it. Put overhanging stickers and tape outside it.
- Backdrops are blurred in the image files, not with a CSS filter, to keep phones smooth. Give each page its own scene and crop through `Backdrop`.
- The door leaves show the same facade image, offset by percentages in `.door-leaf img`. If the painting changes, measure the door again.
- `celebrate()` may only be called from a user action.
- Honour `prefersCalm()` for timed or scripted motion. CSS motion is handled globally.
- Every visible control must work. Unbuilt rooms appear as plain text with a phase, never as links.
- Dates are local `YYYY-MM-DD` strings. Use `src/lib/dates.ts`.
- `StickerBoard` decorates any content. Give it a unique `page` key.
- Unfinished tasks roll into today without scolding. No streaks or guilt.
- Fonts are self-hosted and include Cyrillic, because the owner writes in Russian.
- `docs/` and `src/examples` hold reference patterns for forms and data fetching.

Import with `@/`. Components are PascalCase; files are kebab-case. `src/routeTree.gen.ts` is generated.

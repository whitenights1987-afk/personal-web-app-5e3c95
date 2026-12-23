# My Little HQ: roadmap

One house, two sides: a public porch and a private house. Work through the milestones in order. Each one should leave the site usable.

## Milestone 1: first preview (built)

- `/` illustrated front door that opens
- `/porch` public homepage with sample essays, the built-in radio, and the Magic 8-Ball
- `/login` visual preview of the private door (no real authentication)
- `/house` private home: priorities, tasks, upcoming plans, countdown, radio, proverb, nonsense, choosable widgets
- `/house/today` daily planner: tasks, priorities, notes, appointments, time blocks, stickers
- `/house/stickers` ten packs, 60 original stickers, favourites, and a practice page
- Day and night themes, calmer motion, photographic backdrops

Data is sample content plus edits kept in the browser's local storage.

## Milestone 2: real lock, real storage

- **Decision for the owner:** Supabase (preferred in the brief) or the hosting platform's own login and database.
- Signup limited to the owner, login, logout, password recovery.
- `/house` and every data endpoint checked on the server; every record tied to its user.
- Tables for tasks, plans, notes, countdown, widget choices, placed and favourite stickers.
- Offer to move anything already edited in the browser into the account. Do not discard it silently.
- Test signed-out access, guessed URLs, and access with a second account.

## Milestone 3: journal and scrapbook

- Writing journal with autosave, tags, and search
- Brain dump
- Mood journal
- Memory scrapbook with private photo storage
- Sticker drawer on each of them

## Milestone 4: planners and daily records

- Month with twelve covers, each with its own backdrop
- Week
- Daily check-in
- Habits, with no streak penalties

## Milestone 5: backup and settings

- Export and import of everything, with a preview before restoring
- Account settings and privacy page

## Milestone 6: study rooms

- University, Languages, Medical interpreting, Career

## Milestone 7: life rooms

- Money with charts, Health, Workouts

## Milestone 8: shelf and year

- Reading shelf with a reading view, Creative projects, Travel, Year

## Milestone 9: the full porch

- Writing and publishing real essays, one address per essay
- About me, Links
- Spotify embed (needs the owner's playlist link)
- Drawing pad

## Milestone 10: test and open the door

- Installable app and offline caching
- Full pass on phone and desktop: navigation, controls, stickers, themes, backup, access control
- Make the porch public only after the owner approves

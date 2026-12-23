/** The full map of the private house: 21 pages in six sections, plus Settings. */
export type Room = {
  name: string
  to?: '/house' | '/house/today' | '/house/stickers'
  phase?: 2 | 3
}
export type Section = { name: string; color: string; rooms: Room[] }

export const houseMap: Section[] = [
  {
    name: 'Today',
    color: 'var(--tangerine)',
    rooms: [
      { name: 'Home', to: '/house' },
      { name: 'Daily planner', to: '/house/today' },
      { name: 'Daily check-in', phase: 2 },
      { name: 'Habits', phase: 2 },
    ],
  },
  {
    name: 'Planner',
    color: 'var(--cobalt)',
    rooms: [
      { name: 'Month', phase: 2 },
      { name: 'Week', phase: 2 },
      { name: 'Year', phase: 3 },
    ],
  },
  {
    name: 'Study',
    color: 'var(--turquoise)',
    rooms: [
      { name: 'University', phase: 3 },
      { name: 'Languages', phase: 3 },
      { name: 'Medical interpreting', phase: 3 },
      { name: 'Career', phase: 3 },
    ],
  },
  {
    name: 'Life',
    color: 'var(--leaf)',
    rooms: [
      { name: 'Money', phase: 3 },
      { name: 'Health', phase: 3 },
      { name: 'Workouts', phase: 3 },
    ],
  },
  {
    name: 'Journal',
    color: 'var(--bougainvillea)',
    rooms: [
      { name: 'Writing journal', phase: 2 },
      { name: 'Brain dump', phase: 2 },
      { name: 'Mood journal', phase: 2 },
      { name: 'Memory scrapbook', phase: 2 },
    ],
  },
  {
    name: 'Shelf',
    color: 'var(--coral)',
    rooms: [
      { name: 'Reading shelf', phase: 3 },
      { name: 'Creative projects', phase: 3 },
      { name: 'Travel & experiences', phase: 3 },
    ],
  },
  {
    name: 'Settings',
    color: 'var(--lemon)',
    rooms: [
      { name: 'Sticker library', to: '/house/stickers' },
      { name: 'Backup & account', phase: 2 },
    ],
  },
]

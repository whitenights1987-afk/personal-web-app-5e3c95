/**
 * SAMPLE CONTENT for the first preview. Everything invented lives here so it can
 * be swapped for real records and real posts in later phases.
 */
import { addDays, todayIso } from '@/lib/dates'

export type Priority = 'must' | 'should' | 'could'
export type Task = {
  id: string
  title: string
  notes: string
  date: string
  priority: Priority
  done: boolean
}
export type Plan = {
  id: string
  title: string
  date: string
  start: string
  end: string
  kind: 'appointment' | 'block'
}
export type Countdown = { title: string; date: string }

export function sampleTasks(): Task[] {
  const today = todayIso()
  const task = (
    id: string,
    title: string,
    priority: Priority,
    days = 0,
    notes = '',
    done = false,
  ): Task => ({ id, title, priority, date: addDays(today, days), notes, done })
  return [
    task(
      't1',
      'Send the seminar outline',
      'must',
      0,
      'Two pages, the short version is fine.',
    ),
    task('t2', 'Twenty cardiology terms, out loud', 'must'),
    task('t3', 'Water the basil', 'should', 0, '', true),
    task('t4', 'Call grandma back', 'should'),
    task('t5', 'Find the other blue sock', 'could'),
    task('t6', 'Return the library book', 'must', 1),
    task('t7', 'Italian: one page of the novel', 'should', 1),
  ]
}

export function samplePlans(): Plan[] {
  const today = todayIso()
  return [
    {
      id: 'p1',
      title: 'Slow breakfast, no phone',
      date: today,
      start: '08:15',
      end: '08:50',
      kind: 'block',
    },
    {
      id: 'p2',
      title: 'Linguistics lecture',
      date: today,
      start: '10:30',
      end: '12:00',
      kind: 'appointment',
    },
    {
      id: 'p3',
      title: 'Interpreting practice',
      date: today,
      start: '16:00',
      end: '16:45',
      kind: 'block',
    },
    {
      id: 'p4',
      title: 'Dentist',
      date: addDays(today, 1),
      start: '09:40',
      end: '10:10',
      kind: 'appointment',
    },
    {
      id: 'p5',
      title: 'Coffee by the harbour',
      date: addDays(today, 3),
      start: '17:30',
      end: '19:00',
      kind: 'appointment',
    },
  ]
}

export const sampleCountdown = (): Countdown => ({
  title: 'Toes in the sea',
  date: addDays(todayIso(), 23),
})

/** Traditional proverbs, in the languages being studied. */
export const proverbs = [
  {
    text: 'Chi va piano, va sano e va lontano.',
    lang: 'it',
    meaning: 'Who goes slowly goes safely, and goes far.',
  },
  {
    text: 'Глаза боятся, а руки делают.',
    lang: 'ru',
    meaning: 'The eyes are afraid, but the hands get it done.',
  },
  {
    text: 'A tavola non si invecchia.',
    lang: 'it',
    meaning: 'At the table, nobody grows old.',
  },
  {
    text: 'Тише едешь, дальше будешь.',
    lang: 'ru',
    meaning: 'Ride quieter and you will get further.',
  },
  {
    text: 'Dopo la pioggia viene il sereno.',
    lang: 'it',
    meaning: 'After the rain comes clear sky.',
  },
  {
    text: 'Утро вечера мудренее.',
    lang: 'ru',
    meaning: 'Morning is wiser than evening.',
  },
  {
    text: 'Many hands make light work.',
    lang: 'en',
    meaning: 'So does one cat, supervising.',
  },
]

export const funnies = [
  {
    sticker: 's1-11',
    text: 'A pigeon has reviewed your schedule. It has no notes and would like bread.',
  },
  {
    sticker: 's1-10',
    text: 'Local seagull completes all goals by 9 a.m. All of them were chips.',
  },
  {
    sticker: 's2-4',
    text: 'The alarm clock has gone on ahead. It says it will meet you there.',
  },
  {
    sticker: 's1-8',
    text: 'Tomato found out it is a fruit. Please give it a minute.',
  },
  {
    sticker: 's1-6',
    text: 'The snail is never late for home. Think about it.',
  },
  {
    sticker: 's2-5',
    text: 'Brain did one push-up and has asked for a certificate.',
  },
  {
    sticker: 's1-5',
    text: 'Sardine bought a hat for a beach it already lives next to.',
  },
]

export const samplePosts = [
  {
    id: 'lemons',
    title: 'What to do with too many lemons',
    minutes: 2,
    sticker: 's5-7',
    color: 'var(--lemon)',
    body: [
      'Someone left a bag of lemons on the step. No note, eleven lemons, one of them still wearing a leaf.',
      'I made a jar of something that was almost marmalade. I put two on the windowsill because they looked good there. I gave three away and got a story back for each one, which is a better exchange rate than any bank.',
      'The last one I kept too long. It went light and hard, like a small wooden planet, and now it lives on my desk and holds down the receipts.',
    ],
  },
  {
    id: 'three-languages',
    title: 'Being quiet in three languages',
    minutes: 3,
    sticker: 's2-7',
    color: 'var(--turquoise)',
    body: [
      'There is a particular silence that happens when you know the word in the wrong language. It is not empty. It is a crowded room with everybody pointing at the same chair.',
      'I used to fill it with apologies. Lately I just wait. The word usually turns up, slightly out of breath, holding its hat.',
      'Until it does, people are kinder than you expect. They offer you words the way they would offer you olives.',
    ],
  },
  {
    id: 'blue-doors',
    title: 'A short defence of blue doors',
    minutes: 2,
    sticker: 's5-12',
    color: 'var(--bougainvillea)',
    body: [
      'A blue door does not match anything, which is exactly why it goes with everything.',
      'It fades unevenly. The bottom goes first, where the rain bounces and the cat leans. By year five you can read the weather in it.',
      'If I ever have a house, the kitchen can wait. I am starting with the door.',
    ],
  },
]

export const ballAnswers = [
  'Yes, and wear the good shoes',
  'Ask again after lunch',
  'The sea says yes',
  'Not today, little lemon',
  'Obviously',
  'Only if there is cake',
  'The cat votes no',
  'Sleep on it',
  'Sooner than you think',
  'Make it smaller, then yes',
  'Signs point to the beach',
  'Hmm. No.',
]

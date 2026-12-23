/** Original illustrations in public/stickers, two packs per painted sheet. */
export type Sticker = { id: string; name: string }
export type StickerPack = { id: string; name: string; stickers: Sticker[] }

const pack = (
  id: string,
  name: string,
  sheet: string,
  first: number,
  names: string[],
): StickerPack => ({
  id,
  name,
  stickers: names.map((label, i) => ({
    id: `${sheet}-${first + i}`,
    name: label,
  })),
})

export const stickerPacks: StickerPack[] = [
  pack('characters', 'Characters', 's1', 1, [
    'Strutting lemon',
    'Waving orange',
    'Smug cat',
    'Tea-juggling octopus',
    'Sardine in a sun hat',
    'Snail with a house',
  ]),
  pack('reactions', 'Reactions', 's1', 7, [
    'Speechless cat',
    'Screaming tomato',
    'Happily melting',
    'Seagull thief',
    'Shrugging pigeon',
    'Everything is fine dog',
  ]),
  pack('study', 'Study survival', 's2', 1, [
    'Tired textbooks',
    'Exhausted coffee',
    'Laughing pencil',
    'Runaway alarm',
    'Brain at the gym',
    'Flashcard bundle',
  ]),
  pack('reading', 'Reading', 's2', 7, [
    'Blooming book',
    'Cat asleep on a book',
    'Reading lamp',
    'Teapot and novel',
    'Tile bookmark',
    'Bookish snail',
  ]),
  pack('garden', 'Garden', 's3', 1, [
    'Bougainvillea',
    'Poppy',
    'Potted basil',
    'Olive branch',
    'Prickly pear',
    'Lavender bundle',
  ]),
  pack('moods', 'Moods', 's3', 7, [
    'Sunny',
    'Grumpy cloud',
    'Sleepy moon',
    'Self-hug',
    'All tangled up',
    'Cartwheel star',
  ]),
  pack('travel', 'Travel', 's4', 1, [
    'Turquoise scooter',
    'Patched suitcase',
    'Little sailboat',
    'Lighthouse',
    'Pinned map',
    'Sea postcard',
  ]),
  pack('basics', 'Scrapbook basics', 's4', 7, [
    'Tile tape',
    'Gingham tape',
    'Brass clip',
    'Wax seal',
    'Pinned scrap',
    'Film camera',
  ]),
  pack('seasons', 'Seasons', 's5', 1, [
    'Autumn pumpkin',
    'Orange in a scarf',
    'Almond blossom',
    'Beach umbrella',
    'Festoon lights',
    'Citrus wreath',
  ]),
  pack('citrus', 'Citrus & sea', 's5', 7, [
    'Whole lemon',
    'Blood orange',
    'Blue tile',
    'Olive oil',
    'Lemon granita',
    'Blue door',
  ]),
]

export const allStickers = stickerPacks.flatMap((p) => p.stickers)
const names = new Map(allStickers.map((s) => [s.id, s.name]))

export const stickerName = (id: string) => names.get(id) ?? 'Sticker'
export const stickerSrc = (id: string) => `/stickers/${id}.webp`

export const categories = [
  'All',
  'Nature',
  'Abstract',
  'Anime',
  'Cyberpunk',
  'Minimal',
  'Space',
]

// [title, pid]  pid = picsum.photos photo ID. Change it to swap the picture.
// Every 2nd item (1st, 3rd...) is a phone wallpaper, the others are laptop.
const catalog = {
  Nature: [['Misty Forest', 10], ['Ocean Dawn', 1015], ['Mountain Lake', 1018], ['Golden Valley', 1039]],
  Abstract: [['Liquid Neon', 1062], ['Color Waves', 1069], ['Glass Shapes', 1074], ['Fluid Motion', 1084]],
  Anime: [['Sakura Street', 1011], ['Night Rooftop', 1025], ['Dream Sky', 1035], ['Lantern Town', 1041]],
  Cyberpunk: [['Neon City', 1050], ['Rainy Alley', 1055], ['Chrome Skyline', 1058], ['Night Market', 1067]],
  Minimal: [['Soft Gradient', 1003], ['Single Line', 1005], ['Calm Dunes', 1016], ['Paper Layers', 1021]],
  Space: [['Nebula Bloom', 1027], ['Lonely Planet', 1031], ['Star Trail', 1038], ['Cosmic Dust', 1044]],
}

const SIZES = {
  phone: { thumb: [600, 1000], low: [360, 600], medium: [720, 1200], high: [1080, 1800] },
  laptop: { thumb: [800, 500], low: [640, 400], medium: [1280, 800], high: [1920, 1200] },
}

let id = 1
const items = []

Object.entries(catalog).forEach(([category, list]) => {
  list.forEach(([title, pid], i) => {
    const device = i % 2 === 0 ? 'phone' : 'laptop'
    const s = SIZES[device]
    const img = ([w, h]) => `https://picsum.photos/id/${pid}/${w}/${h}`
    const label = ([w, h]) => `${w}×${h}`

    items.push({
      id,
      title,
      category,
      device,
      tags: [category.toLowerCase(), device, 'ai'],
      thumb: img(s.thumb),
      sizes: {
        low: { url: img(s.low), label: label(s.low) },
        medium: { url: img(s.medium), label: label(s.medium) },
        high: { url: img(s.high), label: label(s.high) },
      },
      downloads: (id * 977) % 5000, // fixed numbers, same on every reload
      createdAt: Date.now() - id * 86400000,
    })
    id++
  })
})

export const wallpapers = items

// Hand-picked covers for the category cards (wallpaper ids)
export const categoryCovers = {
  Nature: 1,
  Abstract: 5,
  Anime: 9,
  Cyberpunk: 13,
  Minimal: 17,
  Space: 21,
}

// Wallpaper shown big in the hero (id 2 = "Ocean Dawn", a laptop-format image)
export const featuredId = 2
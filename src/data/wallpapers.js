export const categories = [
  'All',
  'Nature',
  'Abstract',
  'Anime',
  'Cyberpunk',
  'Minimal',
  'Space',
]

const titles = {
  Nature: ['Misty Forest', 'Golden Valley', 'Ocean Dawn', 'Mountain Lake'],
  Abstract: ['Liquid Neon', 'Color Waves', 'Glass Shapes', 'Fluid Motion'],
  Anime: ['Sakura Street', 'Night Rooftop', 'Dream Sky', 'Lantern Town'],
  Cyberpunk: ['Neon City', 'Rainy Alley', 'Chrome Skyline', 'Night Market'],
  Minimal: ['Soft Gradient', 'Single Line', 'Calm Dunes', 'Paper Layers'],
  Space: ['Nebula Bloom', 'Lonely Planet', 'Star Trail', 'Cosmic Dust'],
}

let id = 1
const items = []

Object.entries(titles).forEach(([category, names]) => {
  names.forEach((title, i) => {
    const device = i % 2 === 0 ? 'phone' : 'laptop'
    const seed = `${category}-${title}`.replace(/\s+/g, '')
    const [w, h] = device === 'phone' ? [600, 1000] : [900, 560]

    // Low / Medium / High resolutions per device type
    const res =
      device === 'phone'
        ? { low: [360, 600], medium: [720, 1200], high: [1080, 1800] }
        : { low: [640, 400], medium: [1280, 800], high: [1920, 1200] }
    const url = (s) =>
      `https://picsum.photos/seed/${seed}/${res[s][0]}/${res[s][1]}`

    items.push({
      id: id++,
      title,
      category,
      device, // 'phone' | 'laptop'
      tags: [category.toLowerCase(), device, 'ai'],
      thumb: `https://picsum.photos/seed/${seed}/${w}/${h}`,
      sizes: {
        low: { url: url('low'), label: `${res.low[0]}×${res.low[1]}` },
        medium: { url: url('medium'), label: `${res.medium[0]}×${res.medium[1]}` },
        high: { url: url('high'), label: `${res.high[0]}×${res.high[1]}` },
      },
      downloads: Math.floor(Math.random() * 5000),
      createdAt: Date.now() - id * 86400000,
    })
  })
})

export const wallpapers = items
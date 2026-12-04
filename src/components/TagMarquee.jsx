import MarqueeModule from 'react-fast-marquee'
import { Sparkles } from 'lucide-react'

// Works whether the library is bundled as a default export or a wrapper object
const Marquee = MarqueeModule.default ?? MarqueeModule

const tags = [
  ['Misty forests', 'Nature'],
  ['Neon cities', 'Cyberpunk'],
  ['Night skies', 'Space'],
  ['Liquid color', 'Abstract'],
  ['Dream worlds', 'Anime'],
  ['Calm minimal', 'Minimal'],
  ['Mountain lakes', 'Nature'],
  ['Rainy streets', 'Cyberpunk'],
]

export default function TagMarquee({ onSelect }) {
  return (
    <section aria-label="Popular themes" className="mb-12 border-y border-line py-4">
      <Marquee pauseOnHover speed={35} gradient={false}>
        {tags.map(([label, category]) => (
          <button
            key={label}
            onClick={() => onSelect(category)}
            className="mx-3 flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm text-muted transition hover:border-accent hover:text-ink"
          >
            <Sparkles size={16} strokeWidth={1.75} className="text-accent" />
            {label}
          </button>
        ))}
      </Marquee>
    </section>
  )
}
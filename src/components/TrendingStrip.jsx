import { useRef } from 'react'
import TiltModule from 'react-parallax-tilt'
import { ChevronLeft, ChevronRight, Download, Flame } from 'lucide-react'

// Works whether the library is bundled as a default export or a wrapper object
const Tilt = TiltModule.default ?? TiltModule

export default function TrendingStrip({ items, onOpen }) {
  const rowRef = useRef(null)
  const scroll = (dir) =>
    rowRef.current?.scrollBy({ left: dir * 400, behavior: 'smooth' })

  if (!items.length) return null

  const arrow =
    'flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition hover:border-accent'

  return (
    <section className="mx-auto max-w-7xl px-4 pb-12">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-xl font-bold sm:text-2xl">
          <Flame size={20} strokeWidth={1.75} className="text-accent" />
          Trending now
        </h2>
        <div className="flex gap-2">
          <button onClick={() => scroll(-1)} aria-label="Scroll left" className={arrow}>
            <ChevronLeft size={20} strokeWidth={1.75} />
          </button>
          <button onClick={() => scroll(1)} aria-label="Scroll right" className={arrow}>
            <ChevronRight size={20} strokeWidth={1.75} />
          </button>
        </div>
      </div>

      <div
        ref={rowRef}
        className="flex gap-4 overflow-x-auto px-2 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, i) => (
          <Tilt
            key={item.id}
            tiltMaxAngleX={8}
            tiltMaxAngleY={8}
            scale={1.04}
            transitionSpeed={900}
            className="shrink-0"
          >
            <button
              type="button"
              onClick={() => onOpen(item)}
              aria-label={`Preview ${item.title}`}
              style={{ aspectRatio: item.device === 'phone' ? '6 / 10' : '16 / 10' }}
              className="group relative block h-60 overflow-hidden rounded-xl bg-surface"
            >
              <img
                src={item.thumb}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2.5 py-0.5 text-xs font-bold text-white backdrop-blur">
                #{i + 1}
              </span>
            </button>
            <p className="mt-2 text-sm font-medium">{item.title}</p>
            <p className="flex items-center gap-1 text-xs text-muted">
              <Download size={12} strokeWidth={1.75} /> {item.downloads}
            </p>
          </Tilt>
        ))}
      </div>
    </section>
  )
}
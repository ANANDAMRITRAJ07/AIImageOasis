import { useRef } from 'react'
import { ChevronLeft, ChevronRight, Download, Flame } from 'lucide-react'

export default function TrendingStrip({ items, onOpen }) {
  const rowRef = useRef(null)

  const scroll = (dir) =>
    rowRef.current?.scrollBy({ left: dir * 400, behavior: 'smooth' })

  if (!items.length) return null

  return (
    <section className="mx-auto max-w-7xl px-4 pb-12">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-xl font-bold sm:text-2xl">
          <Flame className="h-6 w-6 text-orange-500" />
          Trending now
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => scroll(-1)}
            aria-label="Scroll left"
            className="rounded-full border border-slate-200 bg-white p-2 hover:border-cyan-400 dark:border-white/10 dark:bg-white/5"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => scroll(1)}
            aria-label="Scroll right"
            className="rounded-full border border-slate-200 bg-white p-2 hover:border-cyan-400 dark:border-white/10 dark:bg-white/5"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={rowRef}
        className="flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, i) => (
          <button
            key={item.id}
            onClick={() => onOpen(item)}
            style={{ aspectRatio: item.device === 'phone' ? '6 / 10' : '9 / 5.6' }}
            className="group relative h-64 shrink-0 overflow-hidden rounded-xl bg-slate-200 text-left text-white dark:bg-slate-800"
          >
            <img
              src={item.thumb}
              alt={item.title}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2.5 py-0.5 text-xs font-bold backdrop-blur">
              #{i + 1}
            </span>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3">
              <p className="text-sm font-semibold">{item.title}</p>
              <p className="flex items-center gap-1 text-xs text-slate-300">
                <Download className="h-3 w-3" /> {item.downloads}
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
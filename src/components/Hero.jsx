import { motion } from 'framer-motion'
import { Search, Smartphone, Monitor, Download } from 'lucide-react'
import MaskedHeading from './MaskedHeading'

// Optional: a dedicated colourful image for the heading, e.g. '/hero-mask.jpg'
// (put the file in the public folder). Leave empty to use the featured wallpaper.
const MASK_SRC = ''

export default function Hero({ search, setSearch, featured, onOpen }) {
  const submit = (e) => {
    e.preventDefault()
    document.getElementById('browse')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:py-20">
      <div>
        <MaskedHeading
          tag="h1"
          text="Wallpapers for every screen"
          mediaType="image"
          src={MASK_SRC || featured?.sizes?.medium?.url}
          reveal="rise"
          trigger="view"
          align="left"
          weight={800}
          tracking={-0.03}
          lineHeight={1.05}
          textScale={0.105}
          fillScale={1.25}
          parallax={20}
          drift={18}
          brightness={0.8}
          saturation={1.4}
          outline
          outlineWidth={2}
          duration={1.1}
          stagger={0.09}
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-4 max-w-md text-lg text-muted"
        >
          Free AI-generated wallpapers for your phone and desktop.
        </motion.p>

        <form onSubmit={submit} role="search" className="relative mt-8 max-w-lg">
          <Search
            size={20}
            strokeWidth={1.75}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search mountains, coastlines, or night skies"
            aria-label="Search wallpapers"
            className="h-12 w-full rounded-full border border-line bg-surface pl-12 pr-4 text-sm text-ink outline-none placeholder:text-muted focus:border-accent"
          />
        </form>

        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <li className="flex items-center gap-2">
            <Smartphone size={20} strokeWidth={1.75} /> Phone
          </li>
          <li className="flex items-center gap-2">
            <Monitor size={20} strokeWidth={1.75} /> Desktop
          </li>
          <li className="flex items-center gap-2">
            <Download size={20} strokeWidth={1.75} /> Free download
          </li>
        </ul>
      </div>

      {featured && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          onClick={() => onOpen(featured)}
          aria-label={`Preview ${featured.title}`}
          className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl bg-surface text-left"
        >
          <img
            src={featured.sizes.medium.url}
            alt={featured.title}
            fetchPriority="high"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-[#f3f1eb]">
            <p className="font-semibold">{featured.title}</p>
            <p className="text-xs text-[#b8bdb7]">Featured · click to preview</p>
          </div>
        </motion.button>
      )}
    </section>
  )
}
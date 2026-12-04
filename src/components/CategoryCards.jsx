import { motion } from 'framer-motion'
import TiltModule from 'react-parallax-tilt'

// Works whether the library is bundled as a default export or a wrapper object
const Tilt = TiltModule.default ?? TiltModule

export default function CategoryCards({ categories, wallpapers, covers, onSelect }) {
  const cards = categories
    .filter((c) => c !== 'All')
    .map((name) => {
      const cover = wallpapers.find((w) => w.id === covers[name])
      return {
        name,
        count: wallpapers.filter((w) => w.category === name).length,
        src: cover?.thumb,
      }
    })

  return (
    <section className="mx-auto max-w-7xl px-4 pb-12">
      <h2 className="mb-4 text-xl font-bold sm:text-2xl">Browse by category</h2>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {cards.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.03} transitionSpeed={900}>
              <button
                type="button"
                onClick={() => onSelect(c.name)}
                className="group relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-surface text-left text-[#f3f1eb]"
              >
                {c.src && (
                  <img
                    src={c.src}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute bottom-0 p-3">
                  <p className="font-bold">{c.name}</p>
                  <p className="text-xs text-[#b8bdb7]">{c.count} wallpapers</p>
                </div>
              </button>
            </Tilt>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
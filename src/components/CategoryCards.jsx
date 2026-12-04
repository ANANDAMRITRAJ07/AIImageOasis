import { motion } from 'framer-motion'

export default function CategoryCards({ categories, wallpapers, onSelect }) {
  const cards = categories
    .filter((c) => c !== 'All')
    .map((name) => {
      const list = wallpapers.filter((w) => w.category === name)
      const cover = list.find((w) => w.device === 'laptop') || list[0]
      return { name, count: list.length, cover: cover?.thumb }
    })

  return (
    <section className="mx-auto max-w-7xl px-4 pb-12">
      <h2 className="mb-4 text-xl font-bold sm:text-2xl">Browse by category</h2>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {cards.map((c, i) => (
          <motion.button
            key={c.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            onClick={() => onSelect(c.name)}
            className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-slate-200 text-left text-white dark:bg-slate-800"
          >
            {c.cover && (
              <img
                src={c.cover}
                alt={c.name}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="absolute bottom-0 p-3">
              <p className="font-bold">{c.name}</p>
              <p className="text-xs text-slate-300">{c.count} wallpapers</p>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  )
}
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download } from 'lucide-react'
import FavoriteButton from './FavoriteButton'

export default function WallpaperCard({ item, onOpen, isFav, onToggleFav }) {
  const [loaded, setLoaded] = useState(false)
  const ratio = item.device === 'phone' ? '6 / 10' : '16 / 10'

  return (
    <motion.figure
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="mb-5 break-inside-avoid"
    >
      <div
        style={{ aspectRatio: ratio }}
        className={`group relative overflow-hidden rounded-xl bg-surface ${
          loaded ? '' : 'animate-pulse'
        }`}
      >
        <button
          type="button"
          onClick={() => onOpen(item)}
          aria-label={`Preview ${item.title}`}
          className="absolute inset-0 h-full w-full"
        >
          <img
            src={item.thumb}
            alt={item.title}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </button>

        <FavoriteButton
          title={item.title}
          saved={isFav}
          onToggle={() => onToggleFav(item.id)}
          className="absolute right-2 top-2"
        />
      </div>

      <figcaption className="mt-2 flex items-baseline justify-between gap-2 px-1">
        <span className="truncate text-sm font-medium">{item.title}</span>
        <span className="flex shrink-0 items-center gap-1 text-xs text-muted">
          <Download size={12} strokeWidth={1.75} /> {item.downloads}
        </span>
      </figcaption>
      <p className="px-1 text-xs text-muted">{item.category}</p>
    </motion.figure>
  )
}
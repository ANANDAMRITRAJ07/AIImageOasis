import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Heart } from 'lucide-react'

export default function WallpaperCard({ item, onOpen, isFav, onToggleFav }) {
  const [loaded, setLoaded] = useState(false)
  const ratio = item.device === 'phone' ? '6 / 10' : '9 / 5.6'

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      onClick={() => onOpen(item)}
      style={{ aspectRatio: ratio }}
      className={`group relative mb-4 cursor-pointer break-inside-avoid overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-800 ${
        loaded ? '' : 'animate-pulse'
      }`}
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

      <button
        onClick={(e) => {
          e.stopPropagation()
          onToggleFav(item.id)
        }}
        aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
        className="absolute right-2 top-2 rounded-full bg-black/40 p-2 backdrop-blur transition hover:bg-black/60"
      >
        <Heart
          className={`h-4 w-4 ${isFav ? 'fill-pink-500 text-pink-500' : 'text-white'}`}
        />
      </button>

      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-transparent to-transparent p-3 text-white opacity-0 transition group-hover:opacity-100">
        <p className="font-semibold">{item.title}</p>
        <div className="flex items-center justify-between text-xs text-slate-300">
          <span>{item.category}</span>
          <span className="flex items-center gap-1">
            <Download className="h-3 w-3" /> {item.downloads}
          </span>
        </div>
      </div>
    </motion.div>
  )
}
import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Heart } from 'lucide-react'
import DownloadMenu from './DownloadMenu'

export default function PreviewModal({
  item,
  onClose,
  onPrev,
  onNext,
  isFav,
  onToggleFav,
}) {
  // Keyboard: Esc, ← →
  useEffect(() => {
    if (!item) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [item, onClose, onPrev, onNext])

  // Lock page scroll while open
  useEffect(() => {
    if (!item) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [item])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 text-white"
        >
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              onPrev()
            }}
            aria-label="Previous"
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 hover:bg-white/20 sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onNext()
            }}
            aria-label="Next"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 hover:bg-white/20 sm:right-6"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-full w-full max-w-4xl flex-col items-center gap-4"
          >
            {/* Image wrapper: heart on top-left, download on top-right */}
            <div className="relative inline-block max-w-full">
              <img
                src={item.sizes.medium.url}
                alt={item.title}
                className="max-h-[75vh] w-auto max-w-full rounded-xl object-contain"
              />

              <button
                onClick={() => onToggleFav(item.id)}
                aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
                className="absolute left-3 top-3 rounded-full bg-black/50 p-2.5 backdrop-blur hover:bg-black/70 sm:left-4 sm:top-4"
              >
                <Heart
                  className={`h-5 w-5 ${
                    isFav ? 'fill-pink-500 text-pink-500' : 'text-white'
                  }`}
                />
              </button>

              <div className="absolute right-3 top-3 sm:right-4 sm:top-4">
                <DownloadMenu item={item} />
              </div>
            </div>

            <div className="w-full">
              <h2 className="text-lg font-bold">{item.title}</h2>
              <p className="text-sm text-slate-400">
                {item.category} · {item.device === 'phone' ? 'Phone' : 'Laptop'} wallpaper
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
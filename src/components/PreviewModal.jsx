import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  ChevronLeft,
  ChevronRight,
  Smartphone,
  Monitor,
  Image as ImageIcon,
} from 'lucide-react'
import DownloadMenu from './DownloadMenu'
import FavoriteButton from './FavoriteButton'
import ShareButton from './ShareButton'
import DeviceMockup from './DeviceMockup'
import RelatedStrip from './RelatedStrip'

const navBtn =
  'absolute flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20'

export default function PreviewModal({
  item,
  onClose,
  onPrev,
  onNext,
  isFav,
  onToggleFav,
  related,
  onSelectRelated,
}) {
  const [view, setView] = useState('photo') // 'photo' | 'device'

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

  useEffect(() => {
    if (!item) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [item])

  const DeviceIcon = item?.device === 'phone' ? Smartphone : Monitor

  const toggleBtn = (value, label, Icon) => (
    <button
      onClick={() => setView(value)}
      aria-pressed={view === value}
      className={`flex h-9 items-center gap-1.5 rounded-full px-3 text-sm transition ${
        view === value ? 'bg-[#b9cba8] font-semibold text-[#181a19]' : 'text-[#b8bdb7] hover:text-white'
      }`}
    >
      <Icon size={18} strokeWidth={1.75} />
      {label}
    </button>
  )

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#101211]/95 p-4 text-[#f3f1eb]"
        >
          <button
            onClick={onClose}
            aria-label="Close preview"
            className={`${navBtn} right-3 top-3 z-10`}
          >
            <X size={20} strokeWidth={1.75} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              onPrev()
            }}
            aria-label="Previous wallpaper"
            className={`${navBtn} left-2 top-1/2 z-10 -translate-y-1/2 sm:left-6`}
          >
            <ChevronLeft size={24} strokeWidth={1.75} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onNext()
            }}
            aria-label="Next wallpaper"
            className={`${navBtn} right-2 top-1/2 z-10 -translate-y-1/2 sm:right-6`}
          >
            <ChevronRight size={24} strokeWidth={1.75} />
          </button>

          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-full w-full max-w-4xl flex-col items-center gap-4 overflow-y-auto px-1 pb-2 pt-12"
          >
            <div className="inline-flex rounded-full border border-white/15 p-1">
              {toggleBtn('photo', 'Photo', ImageIcon)}
              {toggleBtn('device', 'On device', DeviceIcon)}
            </div>

            {view === 'photo' ? (
              <div className="relative inline-block max-w-full">
                <img
                  src={item.sizes.medium.url}
                  alt={item.title}
                  className="max-h-[55vh] w-auto max-w-full rounded-xl object-contain"
                />
                <FavoriteButton
                  title={item.title}
                  saved={isFav}
                  onToggle={() => onToggleFav(item.id)}
                  className="absolute left-3 top-3 sm:left-4 sm:top-4"
                />
                <div className="absolute right-3 top-3 sm:right-4 sm:top-4">
                  <DownloadMenu item={item} />
                </div>
              </div>
            ) : (
              <div className="relative flex w-full justify-center rounded-xl bg-[#242725] px-4 py-10">
                <FavoriteButton
                  title={item.title}
                  saved={isFav}
                  onToggle={() => onToggleFav(item.id)}
                  className="absolute left-3 top-3"
                />
                <div className="absolute right-3 top-3 z-10">
                  <DownloadMenu item={item} />
                </div>
                <DeviceMockup item={item} />
              </div>
            )}

            <div className="flex w-full flex-wrap items-start justify-between gap-3 rounded-xl bg-[#242725] p-4">
              <div>
                <h2 className="text-lg font-bold">{item.title}</h2>
                <p className="mt-1 flex items-center gap-2 text-sm text-[#b8bdb7]">
                  <DeviceIcon size={20} strokeWidth={1.75} />
                  {item.category} · {item.device === 'phone' ? 'Phone' : 'Desktop'} wallpaper
                </p>
                <p className="mt-2 text-xs text-[#b8bdb7]">
                  Available sizes:{' '}
                  {['low', 'medium', 'high'].map((k) => item.sizes[k].label).join('  ·  ')}
                </p>
              </div>
              <ShareButton item={item} />
            </div>

            <RelatedStrip items={related} onSelect={onSelectRelated} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
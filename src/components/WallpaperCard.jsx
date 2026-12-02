import { motion } from 'framer-motion'
import { Download } from 'lucide-react'

export default function WallpaperCard({ item, onOpen }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      onClick={() => onOpen(item)}
      className="group relative mb-4 cursor-pointer overflow-hidden rounded-xl bg-slate-900"
    >
      <img
        src={item.thumb}
        alt={item.title}
        loading="lazy"
        className="w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-transparent to-transparent p-3 opacity-0 transition group-hover:opacity-100">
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
import WallpaperCard from './WallpaperCard'

export default function WallpaperGrid({ items, onOpen, isFav, onToggleFav }) {
  if (items.length === 0) {
    return (
      <p className="py-20 text-center text-slate-500">
        No wallpapers found. Try a different search or filter.
      </p>
    )
  }

  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
      {items.map((item) => (
        <WallpaperCard
          key={item.id}
          item={item}
          onOpen={onOpen}
          isFav={isFav(item.id)}
          onToggleFav={onToggleFav}
        />
      ))}
    </div>
  )
}
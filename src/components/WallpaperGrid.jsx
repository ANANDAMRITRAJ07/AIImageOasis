import Masonry from 'react-masonry-css'
import WallpaperCard from './WallpaperCard'

const breakpoints = { default: 4, 1100: 3, 700: 2, 480: 1 }

export default function WallpaperGrid({ items, onOpen }) {
  if (items.length === 0) {
    return (
      <p className="py-20 text-center text-slate-500">
        No wallpapers found. Try a different search or filter.
      </p>
    )
  }

  return (
    <Masonry
      breakpointCols={breakpoints}
      className="flex gap-4"
      columnClassName="flex flex-col"
    >
      {items.map((item) => (
        <WallpaperCard key={item.id} item={item} onOpen={onOpen} />
      ))}
    </Masonry>
  )
}
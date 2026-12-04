import { Heart } from 'lucide-react'

export default function FavoriteButton({ title, saved, onToggle, className = '' }) {
  return (
    <button
      type="button"
      aria-label={`Favorite ${title}`}
      aria-pressed={saved}
      onClick={(e) => {
        e.stopPropagation()
        onToggle()
      }}
      className={`flex h-11 w-11 items-center justify-center rounded-full bg-black/50 backdrop-blur transition hover:bg-black/70 ${
        saved ? 'text-[#b9cba8]' : 'text-white'
      } ${className}`}
    >
      <Heart
        size={20}
        strokeWidth={1.75}
        fill={saved ? 'currentColor' : 'none'}
        aria-hidden="true"
      />
    </button>
  )
}
import { Share2 } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ShareButton({ item }) {
  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}#wallpaper-${item.id}`
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${item.title} wallpaper`,
          text: 'Free AI-generated wallpaper from AIImageOasis',
          url,
        })
        return
      }
      await navigator.clipboard.writeText(url)
      toast.success('Link copied')
    } catch (e) {
      if (e?.name !== 'AbortError') toast.error('Could not share this link')
    }
  }

  return (
    <button
      onClick={share}
      aria-label={`Share ${item.title}`}
      className="flex h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-sm transition hover:bg-white/10"
    >
      <Share2 size={20} strokeWidth={1.75} />
      Share
    </button>
  )
}
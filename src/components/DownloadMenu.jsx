import { useEffect, useRef, useState } from 'react'
import { Download, ChevronDown, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { downloadImage } from '../utils/download'

const tiers = [
  { key: 'low', name: 'Low', hint: 'Small size, fast' },
  { key: 'medium', name: 'Medium', hint: 'Balanced' },
  { key: 'high', name: 'High', hint: 'Best quality' },
]

export default function DownloadMenu({ item }) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  const handleDownload = async (tier) => {
    setOpen(false)
    setLoading(true)
    const size = item.sizes[tier]
    const filename = `aiimageoasis-${item.title.replace(/\s+/g, '-').toLowerCase()}-${tier}.jpg`
    try {
      await downloadImage(size.url, filename)
      toast.success(`Downloaded ${item.title} (${size.label})`)
    } catch {
      toast.error('Download failed. Opening image in a new tab instead.')
      window.open(size.url, '_blank')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        disabled={loading}
        aria-expanded={open}
        className="flex h-11 items-center gap-2 rounded-full bg-[#b9cba8] px-5 text-sm font-semibold text-[#181a19] shadow-lg shadow-black/40 transition hover:bg-[#c8d8b8] disabled:opacity-60"
      >
        {loading ? (
          <Loader2 size={20} strokeWidth={1.75} className="animate-spin" />
        ) : (
          <Download size={20} strokeWidth={1.75} />
        )}
        Download
        <ChevronDown
          size={16}
          strokeWidth={1.75}
          className={`transition ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-10 mt-2 w-64 overflow-hidden rounded-xl border border-white/10 bg-[#242725] text-[#f3f1eb] shadow-xl">
          {tiers.map((t) => (
            <button
              key={t.key}
              onClick={() => handleDownload(t.key)}
              className="flex w-full items-center justify-between px-4 py-3 text-left text-sm hover:bg-white/10"
            >
              <span>
                <span className="block font-semibold">{t.name}</span>
                <span className="text-xs text-[#b8bdb7]">{t.hint}</span>
              </span>
              <span className="text-xs font-medium text-[#b9cba8]">
                {item.sizes[t.key].label}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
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
      toast.success(`Downloaded ${item.title} (${tier})`)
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
        className="flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-60"
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Download className="h-4 w-4" />
        )}
        Download
        <ChevronDown className={`h-4 w-4 transition ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
          <div className="absolute right-0 top-full z-10 mt-2 w-60 overflow-hidden rounded-xl border border-white/10 bg-slate-900 shadow-xl">          {tiers.map((t) => (
            <button
              key={t.key}
              onClick={() => handleDownload(t.key)}
              className="flex w-full items-center justify-between px-4 py-3 text-left text-sm hover:bg-white/10"
            >
              <span>
                <span className="block font-semibold">{t.name}</span>
                <span className="text-xs text-slate-400">{t.hint}</span>
              </span>
              <span className="text-xs text-cyan-400">{item.sizes[t.key].label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
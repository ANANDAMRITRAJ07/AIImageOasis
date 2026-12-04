import { useState } from 'react'
import { Archive } from 'lucide-react'
import toast from 'react-hot-toast'
import { downloadZip } from '../utils/zipDownload'
import { celebrate } from '../utils/celebrate'

export default function FavoritesZipButton({ items }) {
  const [tier, setTier] = useState('medium')
  const [busy, setBusy] = useState(false)

  if (!items.length) return null

  const run = async () => {
    setBusy(true)
    const id = toast.loading(`Preparing ${items.length} wallpapers...`)
    try {
      await downloadZip(items, tier, (done, total) =>
        toast.loading(`Fetching ${done} of ${total}...`, { id })
      )
      toast.success('ZIP ready', { id })
      celebrate()
    } catch {
      toast.error('ZIP failed. Please try again.', { id })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex items-center gap-2">
      <select
        value={tier}
        onChange={(e) => setTier(e.target.value)}
        aria-label="ZIP quality"
        className="h-10 rounded-full border border-line bg-surface px-3 text-sm text-ink outline-none focus:border-accent"
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button
        onClick={run}
        disabled={busy}
        className="flex h-10 items-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-accent-ink transition hover:bg-accent-hover disabled:opacity-60"
      >
        <Archive size={20} strokeWidth={1.75} />
        ZIP ({items.length})
      </button>
    </div>
  )
}
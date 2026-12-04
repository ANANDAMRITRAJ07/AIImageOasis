import { ArrowUpDown } from 'lucide-react'

export default function SortSelect({ sort, setSort }) {
  return (
    <label className="flex items-center gap-2 text-sm text-muted">
      <ArrowUpDown size={20} strokeWidth={1.75} />
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="h-10 rounded-full border border-line bg-surface px-3 text-ink outline-none focus:border-accent"
      >
        <option value="newest">Newest</option>
        <option value="popular">Most downloaded</option>
      </select>
    </label>
  )
}
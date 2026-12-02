import { ArrowUpDown } from 'lucide-react'

export default function SortSelect({ sort, setSort }) {
  return (
    <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
      <ArrowUpDown className="h-4 w-4 text-cyan-500" />
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="rounded-full border border-slate-200 bg-white px-3 py-1.5 outline-none focus:border-cyan-400 dark:border-white/10 dark:bg-slate-900"
      >
        <option value="newest">Newest</option>
        <option value="popular">Most downloaded</option>
      </select>
    </label>
  )
}
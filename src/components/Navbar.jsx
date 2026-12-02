import { Search, Sparkles } from 'lucide-react'

export default function Navbar({ search, setSearch }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <a href="#" className="flex items-center gap-2 text-xl font-bold">
          <Sparkles className="h-6 w-6 text-cyan-400" />
          <span>
            AI<span className="text-cyan-400">Image</span>Oasis
          </span>
        </a>

        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search wallpapers..."
            className="w-full rounded-full border border-white/10 bg-white/5 py-2 pl-10 pr-4 text-sm outline-none placeholder:text-slate-500 focus:border-cyan-400"
          />
        </div>
      </div>
    </header>
  )
}
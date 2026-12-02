import { Search, Sparkles } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

export default function Navbar({ search, setSearch, theme, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-slate-50/80 backdrop-blur dark:border-white/10 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <a href="#" className="flex items-center gap-2 text-xl font-bold">
          <Sparkles className="h-6 w-6 text-cyan-500 dark:text-cyan-400" />
          <span className="hidden sm:inline">
            AI<span className="text-cyan-500 dark:text-cyan-400">Image</span>Oasis
          </span>
        </a>

        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search wallpapers..."
            className="w-full rounded-full border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm outline-none placeholder:text-slate-400 focus:border-cyan-400 dark:border-white/10 dark:bg-white/5 dark:placeholder:text-slate-500"
          />
        </div>

        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </header>
  )
}
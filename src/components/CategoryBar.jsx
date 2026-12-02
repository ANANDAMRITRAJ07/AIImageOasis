export default function CategoryBar({ categories, active, setActive }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setActive(cat)}
          className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-sm transition ${
            active === cat
              ? 'border-cyan-400 bg-cyan-400 font-semibold text-slate-950'
              : 'border-slate-200 bg-white text-slate-700 hover:border-cyan-400/50 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
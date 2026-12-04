export default function CategoryBar({ categories, active, setActive }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setActive(cat)}
          aria-pressed={active === cat}
          className={`h-10 whitespace-nowrap rounded-full border px-4 text-sm transition ${
            active === cat
              ? 'border-accent bg-accent font-semibold text-accent-ink'
              : 'border-line bg-surface text-muted hover:text-ink'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
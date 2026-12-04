export default function RelatedStrip({ items, onSelect }) {
  if (!items.length) return null

  return (
    <div className="w-full">
      <h3 className="mb-2 text-sm font-semibold text-[#b8bdb7]">Related wallpapers</h3>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {items.map((w) => (
          <button
            key={w.id}
            onClick={() => onSelect(w)}
            aria-label={`Open ${w.title}`}
            className="group shrink-0 text-left"
          >
            <div
              className="h-24 overflow-hidden rounded-lg bg-[#242725]"
              style={{ aspectRatio: w.device === 'phone' ? '6 / 10' : '16 / 10' }}
            >
              <img
                src={w.thumb}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
              />
            </div>
            <p className="mt-1 max-w-[9rem] truncate text-xs text-[#b8bdb7]">{w.title}</p>
          </button>
        ))}
      </div>
    </div>
  )
}
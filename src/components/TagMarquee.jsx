const tags = [
  ['Misty forests', 'Nature'],
  ['Neon cities', 'Cyberpunk'],
  ['Night skies', 'Space'],
  ['Liquid color', 'Abstract'],
  ['Dream worlds', 'Anime'],
  ['Calm minimal', 'Minimal'],
  ['Mountain lakes', 'Nature'],
  ['Rainy streets', 'Cyberpunk'],
]

// Repeat the list so one group is always wider than the screen
const group = [...tags, ...tags, ...tags]

function Group({ onSelect, hidden }) {
  return (
    <div className="flex shrink-0 gap-3 pr-3" aria-hidden={hidden || undefined}>
      {group.map(([label, category], i) => (
        <button
          key={`${label}-${i}`}
          onClick={() => onSelect(category)}
          tabIndex={hidden ? -1 : 0}
          className="h-10 whitespace-nowrap rounded-full border border-line bg-surface px-5 text-sm text-muted transition hover:border-accent hover:text-ink"
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export default function TagMarquee({ onSelect }) {
  return (
    <section
      aria-label="Popular themes"
      className="mb-12 overflow-hidden border-y border-line py-4"
      style={{
        maskImage:
          'linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)',
      }}
    >
      <div className="marquee-track">
        <Group onSelect={onSelect} />
        <Group onSelect={onSelect} hidden />
      </div>
    </section>
  )
}
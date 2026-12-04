import { LayoutGrid, Smartphone, Monitor } from 'lucide-react'

const options = [
  { value: 'all', label: 'All', icon: LayoutGrid },
  { value: 'phone', label: 'Phone', icon: Smartphone },
  { value: 'laptop', label: 'Desktop', icon: Monitor },
]

export default function DeviceFilter({ device, setDevice }) {
  return (
    <div className="inline-flex rounded-full border border-line bg-surface p-1">
      {options.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          onClick={() => setDevice(value)}
          aria-pressed={device === value}
          className={`flex h-9 items-center gap-1.5 rounded-full px-3 text-sm transition ${
            device === value
              ? 'bg-accent font-semibold text-accent-ink'
              : 'text-muted hover:text-ink'
          }`}
        >
          <Icon size={20} strokeWidth={1.75} />
          {label}
        </button>
      ))}
    </div>
  )
}
import { LayoutGrid, Smartphone, Laptop } from 'lucide-react'

const options = [
  { value: 'all', label: 'All', icon: LayoutGrid },
  { value: 'phone', label: 'Phone', icon: Smartphone },
  { value: 'laptop', label: 'Laptop', icon: Laptop },
]

export default function DeviceFilter({ device, setDevice }) {
  return (
    <div className="inline-flex rounded-full border border-white/10 bg-white/5 p-1">
      {options.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          onClick={() => setDevice(value)}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition ${
            device === value
              ? 'bg-cyan-400 font-semibold text-slate-950'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <Icon className="h-4 w-4" />
          {label}
        </button>
      ))}
    </div>
  )
}
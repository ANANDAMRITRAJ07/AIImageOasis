import { useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import CategoryBar from './components/CategoryBar'
import DeviceFilter from './components/DeviceFilter'
import WallpaperGrid from './components/WallpaperGrid'
import { wallpapers, categories } from './data/wallpapers'

export default function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [device, setDevice] = useState('all')
  const [selected, setSelected] = useState(null) // used in Step 4 for preview

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return wallpapers.filter((w) => {
      const matchCategory = category === 'All' || w.category === category
      const matchDevice = device === 'all' || w.device === device
      const matchSearch =
        !q ||
        w.title.toLowerCase().includes(q) ||
        w.tags.some((t) => t.includes(q))
      return matchCategory && matchDevice && matchSearch
    })
  }, [search, category, device])

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-white">
      <Navbar search={search} setSearch={setSearch} />
      <main className="flex-1">
        <Hero />

        <section className="mx-auto max-w-7xl px-4 pb-16">
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <CategoryBar
              categories={categories}
              active={category}
              setActive={setCategory}
            />
            <DeviceFilter device={device} setDevice={setDevice} />
          </div>

          <p className="mb-4 text-sm text-slate-500">
            {filtered.length} wallpapers
          </p>

          <WallpaperGrid items={filtered} onOpen={setSelected} />
        </section>
      </main>
      <Footer />
    </div>
  )
}
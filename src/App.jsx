import { useCallback, useEffect, useMemo, useState } from 'react'
import { Toaster } from 'react-hot-toast'
import { Heart } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import CategoryBar from './components/CategoryBar'
import DeviceFilter from './components/DeviceFilter'
import SortSelect from './components/SortSelect'
import WallpaperGrid from './components/WallpaperGrid'
import SkeletonGrid from './components/SkeletonGrid'
import PreviewModal from './components/PreviewModal'
import TrendingStrip from './components/TrendingStrip'
import CategoryCards from './components/CategoryCards'
import Features from './components/Features'
import Faq from './components/Faq'
import { useFavorites } from './hooks/useFavorites'
import { useTheme } from './hooks/useTheme'
import { wallpapers, categories } from './data/wallpapers'

const PAGE_SIZE = 12

export default function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [device, setDevice] = useState('all')
  const [sort, setSort] = useState('newest')
  const [favOnly, setFavOnly] = useState(false)
  const [visible, setVisible] = useState(PAGE_SIZE)
  const [selected, setSelected] = useState(null)
  const [navList, setNavList] = useState([])
  const [loading, setLoading] = useState(true)

  const { ids: favIds, toggle, isFav } = useFavorites()
  const { theme, toggle: toggleTheme } = useTheme()

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    setVisible(PAGE_SIZE)
  }, [search, category, device, sort, favOnly])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    const list = wallpapers.filter((w) => {
      const matchCategory = category === 'All' || w.category === category
      const matchDevice = device === 'all' || w.device === device
      const matchFav = !favOnly || favIds.includes(w.id)
      const matchSearch =
        !q ||
        w.title.toLowerCase().includes(q) ||
        w.tags.some((t) => t.includes(q))
      return matchCategory && matchDevice && matchFav && matchSearch
    })
    return list.sort((a, b) =>
      sort === 'popular' ? b.downloads - a.downloads : b.createdAt - a.createdAt
    )
  }, [search, category, device, sort, favOnly, favIds])

  const trending = useMemo(
    () => [...wallpapers].sort((a, b) => b.downloads - a.downloads).slice(0, 8),
    []
  )

  const shown = filtered.slice(0, visible)

  // Preview navigation works on whichever list the item was opened from
  const openItem = useCallback((item, list) => {
    setSelected(item)
    setNavList(list)
  }, [])

  const index = selected ? navList.findIndex((w) => w.id === selected.id) : -1

  const close = useCallback(() => setSelected(null), [])
  const next = useCallback(() => {
    if (!navList.length || index === -1) return
    setSelected(navList[(index + 1) % navList.length])
  }, [navList, index])
  const prev = useCallback(() => {
    if (!navList.length || index === -1) return
    setSelected(navList[(index - 1 + navList.length) % navList.length])
  }, [navList, index])

  const pickCategory = (name) => {
    setCategory(name)
    setSearch('')
    setDevice('all')
    setFavOnly(false)
    document.getElementById('browse')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <Navbar
        search={search}
        setSearch={setSearch}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main className="flex-1">
        <Hero />

        {!loading && (
          <>
            <TrendingStrip
              items={trending}
              onOpen={(item) => openItem(item, trending)}
            />
            <CategoryCards
              categories={categories}
              wallpapers={wallpapers}
              onSelect={pickCategory}
            />
          </>
        )}

        <section id="browse" className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-16">
          <h2 className="mb-4 text-xl font-bold sm:text-2xl">All wallpapers</h2>

          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <CategoryBar
              categories={categories}
              active={category}
              setActive={setCategory}
            />
            <DeviceFilter device={device} setDevice={setDevice} />
          </div>

          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-500">
              {loading ? 'Loading...' : `${filtered.length} wallpapers`}
            </p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setFavOnly((v) => !v)}
                className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition ${
                  favOnly
                    ? 'border-pink-500 bg-pink-500/20 text-pink-600 dark:text-pink-300'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-pink-500/50 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
                }`}
              >
                <Heart
                  className={`h-4 w-4 ${favOnly ? 'fill-pink-500 text-pink-500' : ''}`}
                />
                Favorites ({favIds.length})
              </button>
              <SortSelect sort={sort} setSort={setSort} />
            </div>
          </div>

          {loading ? (
            <SkeletonGrid />
          ) : (
            <>
              <WallpaperGrid
                items={shown}
                onOpen={(item) => openItem(item, filtered)}
                isFav={isFav}
                onToggleFav={toggle}
              />

              {visible < filtered.length && (
                <div className="mt-8 text-center">
                  <button
                    onClick={() => setVisible((v) => v + PAGE_SIZE)}
                    className="rounded-full border border-cyan-500 px-6 py-2 text-sm font-semibold text-cyan-600 transition hover:bg-cyan-400 hover:text-slate-950 dark:border-cyan-400 dark:text-cyan-400"
                  >
                    Load more ({filtered.length - visible} left)
                  </button>
                </div>
              )}
            </>
          )}
        </section>

        <Features />
        <Faq />
      </main>
      <Footer />

      <PreviewModal
        item={selected}
        onClose={close}
        onPrev={prev}
        onNext={next}
        isFav={selected ? isFav(selected.id) : false}
        onToggleFav={toggle}
      />
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: '#0f172a',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.1)',
          },
        }}
      />
    </div>
  )
}
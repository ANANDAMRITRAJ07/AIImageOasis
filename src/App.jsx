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
import Faq from './components/Faq'
import RequestSection from './components/RequestSection'
import ScrollProgress from './components/ScrollProgress'
import TagMarquee from './components/TagMarquee'
import FavoritesZipButton from './components/FavoritesZipButton'
import { useFavorites } from './hooks/useFavorites'
import { useTheme } from './hooks/useTheme'
import {
  wallpapers,
  categories,
  categoryCovers,
  featuredId,
} from './data/wallpapers'

const PAGE_SIZE = 12

// Reads #wallpaper-12 from the address bar (used when someone opens a shared link)
function getHashItem() {
  const m = window.location.hash.match(/^#wallpaper-(\d+)$/)
  return m ? wallpapers.find((w) => w.id === Number(m[1])) || null : null
}

export default function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [device, setDevice] = useState('all')
  const [sort, setSort] = useState('newest')
  const [favOnly, setFavOnly] = useState(false)
  const [visible, setVisible] = useState(PAGE_SIZE)
  const [selected, setSelected] = useState(getHashItem)
  const [navList, setNavList] = useState(() => (getHashItem() ? wallpapers : []))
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

  // Keep the address bar in sync with the open wallpaper (share links)
  useEffect(() => {
    if (selected) {
      window.history.replaceState(null, '', `#wallpaper-${selected.id}`)
    } else if (window.location.hash.startsWith('#wallpaper-')) {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      )
    }
  }, [selected])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    const list = wallpapers.filter((w) => {
      const matchCategory = category === 'All' || w.category === category
      const matchDevice = device === 'all' || w.device === device
      const matchFav = !favOnly || favIds.includes(w.id)
      const matchSearch =
        !q ||
        w.title.toLowerCase().includes(q) ||
        w.category.toLowerCase().includes(q) ||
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
  const featured = useMemo(() => wallpapers.find((w) => w.id === featuredId), [])
  const favItems = useMemo(
    () => wallpapers.filter((w) => favIds.includes(w.id)),
    [favIds]
  )

  // Related: same category scores highest, same device type next
  const related = useMemo(() => {
    if (!selected) return []
    return wallpapers
      .filter((w) => w.id !== selected.id)
      .map((w) => ({
        w,
        score:
          (w.category === selected.category ? 2 : 0) +
          (w.device === selected.device ? 1 : 0),
      }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score || b.w.downloads - a.w.downloads)
      .slice(0, 8)
      .map((x) => x.w)
  }, [selected])

  const shown = filtered.slice(0, visible)

  const openItem = useCallback((item, list) => {
    setSelected(item)
    setNavList(list)
  }, [])

  const selectRelated = useCallback((item) => {
    setSelected(item)
    setNavList((list) =>
      list.some((w) => w.id === item.id) ? list : wallpapers
    )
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
    <div className="flex min-h-screen flex-col bg-page text-ink">
      <ScrollProgress />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main className="flex-1">
        <Hero
          search={search}
          setSearch={setSearch}
          featured={featured}
          onOpen={(item) => openItem(item, wallpapers)}
          theme={theme}
        />

        <TagMarquee onSelect={pickCategory} />

        {!loading && (
          <>
            <TrendingStrip
              items={trending}
              onOpen={(item) => openItem(item, trending)}
            />
            <CategoryCards
              categories={categories}
              wallpapers={wallpapers}
              covers={categoryCovers}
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
            <p className="text-sm text-muted">
              {loading ? 'Loading...' : `${filtered.length} wallpapers`}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <FavoritesZipButton items={favItems} />
              <button
                onClick={() => setFavOnly((v) => !v)}
                aria-pressed={favOnly}
                className={`flex h-10 items-center gap-2 rounded-full border px-4 text-sm transition ${
                  favOnly
                    ? 'border-accent bg-accent font-semibold text-accent-ink'
                    : 'border-line bg-surface text-muted hover:text-ink'
                }`}
              >
                <Heart
                  size={20}
                  strokeWidth={1.75}
                  fill={favOnly ? 'currentColor' : 'none'}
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
                    className="h-11 rounded-full border border-accent px-6 text-sm font-semibold text-ink transition hover:bg-accent hover:text-accent-ink"
                  >
                    Load more ({filtered.length - visible} left)
                  </button>
                </div>
              )}
            </>
          )}
        </section>

        <Faq />
        <RequestSection />
      </main>

      <Footer />

      <PreviewModal
        item={selected}
        onClose={close}
        onPrev={prev}
        onNext={next}
        isFav={selected ? isFav(selected.id) : false}
        onToggleFav={toggle}
        related={related}
        onSelectRelated={selectRelated}
      />
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: '#242725',
            color: '#f3f1eb',
            border: '1px solid rgba(243,241,235,0.12)',
          },
        }}
      />
    </div>
  )
}
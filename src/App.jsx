import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'

export default function App() {
  const [search, setSearch] = useState('')

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-white">
      <Navbar search={search} setSearch={setSearch} />
      <main className="flex-1">
        <Hero />
        {/* Step 3: category chips + wallpaper grid go here */}
        <div className="py-20 text-center text-slate-500">
          Wallpaper grid coming next...
        </div>
      </main>
      <Footer />
    </div>
  )
}
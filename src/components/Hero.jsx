import { motion } from 'framer-motion'
import { Download, Smartphone, Laptop } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-4 py-20 text-center">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-cyan-500/10 via-purple-500/5 to-transparent" />

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl"
      >
        Free AI-generated{' '}
        <span className="bg-gradient-to-r from-cyan-500 to-purple-500 bg-clip-text text-transparent">
          wallpapers
        </span>{' '}
        for every screen
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="mx-auto mt-5 max-w-xl text-slate-600 dark:text-slate-400"
      >
        Browse, preview and download in Low, Medium or High quality for your
        phone and laptop.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-700 dark:text-slate-300"
      >
        <span className="flex items-center gap-2"><Smartphone className="h-4 w-4 text-cyan-500" /> Phone ready</span>
        <span className="flex items-center gap-2"><Laptop className="h-4 w-4 text-cyan-500" /> Laptop ready</span>
        <span className="flex items-center gap-2"><Download className="h-4 w-4 text-cyan-500" /> 3 quality options</span>
      </motion.div>
    </section>
  )
}
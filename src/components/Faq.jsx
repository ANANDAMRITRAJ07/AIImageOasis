import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Are the wallpapers free?',
    a: 'Yes. You can download any wallpaper for free, with no account needed.',
  },
  {
    q: 'Can I use them for commercial projects?',
    a: 'Our wallpapers are meant for personal use on your phone, laptop or desktop. For anything else, please contact us first.',
  },
  {
    q: 'Which quality should I choose?',
    a: 'Low is good for older phones and saving data. Medium suits most phones and laptops. High is best for large or high-resolution screens.',
  },
  {
    q: 'Are the images really AI generated?',
    a: 'Yes. Every wallpaper on AIImageOasis is created with AI image generation tools.',
  },
  {
    q: 'How do I set a wallpaper on my device?',
    a: 'Download the image, then on your phone open it in your gallery and choose "Set as wallpaper". On a laptop, right-click the file and choose "Set as desktop background".',
  },
]

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section className="mx-auto max-w-3xl px-4 pb-20">
      <h2 className="mb-6 text-center text-xl font-bold sm:text-2xl">
        Frequently asked questions
      </h2>

      <div className="space-y-3">
        {faqs.map((f, i) => {
          const isOpen = open === i
          return (
            <div
              key={f.q}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-white/10 dark:bg-white/5"
            >
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium"
              >
                {f.q}
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-cyan-500 transition ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="px-5 pb-4 text-sm text-slate-600 dark:text-slate-400">
                      {f.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
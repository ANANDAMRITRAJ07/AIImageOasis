import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import CircularText from './CircularText'

const faqs = [
  {
    q: 'Are the wallpapers free?',
    a: 'Yes. Every wallpaper is free to download, with no account or sign-up.',
  },
  {
    q: 'Can I use them for commercial projects?',
    a: 'Wallpapers are for personal use on your phone, laptop or desktop. For anything else, please contact us first.',
  },
  {
    q: 'Which size should I download?',
    a: 'Phone wallpapers come in 360×600 (Low), 720×1200 (Medium) and 1080×1800 (High). Desktop wallpapers come in 640×400, 1280×800 and 1920×1200. Pick Low to save data, Medium for most screens, and High for sharp results on large or high-resolution displays.',
  },
  {
    q: 'Are the images really AI generated?',
    a: 'Yes. Every wallpaper on AIImageOasis is created with AI image generation tools.',
  },
  {
    q: 'How do I set a wallpaper on my device?',
    a: 'On a phone, open the downloaded image in your gallery and choose "Set as wallpaper". On Windows or Mac, right-click the file and choose "Set as desktop background" (Windows) or use Settings > Wallpaper (Mac).',
  },
]

export default function Faq() {
  const [open, setOpen] = useState(0) // index of the open item, null = all closed

  return (
    <section className="mx-auto max-w-3xl px-4 pb-20">
      {/* Real heading for screen readers and SEO; the spinning ring is the visual version */}
      <h2 className="sr-only">Frequently asked questions</h2>

      <div aria-hidden="true" className="mb-8 flex justify-center">
        <CircularText
          text="Frequently asked questions • "
          size={220}
          fontSize={18}
          fontWeight={700}
          spinDuration={24}
          onHover="slowDown"
          direction="clockwise"
          draggable
          className="text-ink"
        >
          <span className="text-4xl font-bold text-ink">?</span>
        </CircularText>
      </div>

      <div className="space-y-3">
        {faqs.map((f, i) => {
          const isOpen = open === i
          return (
            <motion.div
              key={f.q}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className={`overflow-hidden rounded-2xl border bg-surface text-ink transition duration-300 ${
                isOpen
                  ? 'border-accent shadow-lg'
                  : 'border-line hover:-translate-y-0.5 hover:border-accent'
              }`}
            >
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  className="flex w-full items-center gap-4 px-5 py-4 text-left text-ink sm:px-6 sm:py-5"
                >
                  <span className="font-mono text-sm font-semibold text-muted">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1 font-medium">{f.q}</span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition duration-300 ${
                      isOpen
                        ? 'rotate-45 border-accent bg-accent text-accent-ink'
                        : 'border-line text-muted'
                    }`}
                  >
                    <Plus size={18} strokeWidth={2} />
                  </span>
                </button>
              </h3>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-panel-${i}`}
                    role="region"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                  >
                    <p className="px-5 pb-5 pl-[3.75rem] text-sm leading-relaxed text-muted sm:px-6 sm:pb-6 sm:pl-[4.25rem]">
                      {f.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
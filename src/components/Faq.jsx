import { ChevronDown } from 'lucide-react'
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
          <span className="text-4xl font-bold text-accent">?</span>
        </CircularText>
      </div>

      <div className="space-y-3">
        {faqs.map((f) => (
          <details
            key={f.q}
            className="group rounded-xl border border-line bg-surface"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown
                size={20}
                strokeWidth={1.75}
                className="shrink-0 text-muted transition group-open:rotate-180"
              />
            </summary>
            <p className="px-5 pb-4 text-sm text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
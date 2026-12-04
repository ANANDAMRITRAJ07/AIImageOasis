import { Sparkles, MonitorSmartphone, Download, Gift } from 'lucide-react'

const features = [
  {
    icon: Sparkles,
    title: 'AI generated',
    text: 'Every wallpaper is created with AI, so you will not find these anywhere else.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Phone and laptop',
    text: 'Portrait versions for phones and widescreen versions for laptops and desktops.',
  },
  {
    icon: Download,
    title: 'Low, Medium, High',
    text: 'Pick the quality that suits your screen and your data plan.',
  },
  {
    icon: Gift,
    title: 'Free to download',
    text: 'No sign-up and no watermark. Just pick one and download it.',
  },
]

export default function Features() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16">
      <h2 className="mb-6 text-center text-xl font-bold sm:text-2xl">
        Why AIImageOasis?
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5"
          >
            <div className="mb-3 inline-flex rounded-xl bg-cyan-500/10 p-2.5">
              <Icon className="h-6 w-6 text-cyan-500" />
            </div>
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
import { useState } from 'react'
import { Send, Check } from 'lucide-react'
import toast from 'react-hot-toast'

// Set this later in .env.local and Vercel. Empty = demo mode.
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || ''

const themes = [
  'Nature',
  'Abstract',
  'Anime',
  'Cyberpunk',
  'Minimal',
  'Space',
  'Something else',
]

const field =
  'w-full rounded-xl border border-line bg-page px-4 py-3 text-sm text-ink outline-none placeholder:text-muted focus:border-accent'

const label = 'mb-1.5 block text-sm font-medium'

export default function RequestSection() {
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'sent'

  const submit = async (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)

    // Hidden spam trap: real visitors never fill this in
    if (data.get('website')) return

    setStatus('sending')
    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: data,
        })
        if (!res.ok) throw new Error('Request failed')
      } else {
        // Demo mode: pretend to send
        await new Promise((r) => setTimeout(r, 800))
      }
      setStatus('sent')
    } catch {
      setStatus('idle')
      toast.error('Could not send your request. Please try again.')
    }
  }

  return (
    <section id="request" className="mx-auto max-w-5xl scroll-mt-20 px-4 pb-20">
      <div className="grid gap-10 rounded-3xl border border-line bg-surface p-6 sm:p-10 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">
            Can&rsquo;t find the wallpaper you want?
          </h2>
          <p className="mt-3 text-muted">
            Tell us the scene, colors and screen you have in mind, and we&rsquo;ll
            consider it for a future wallpaper.
          </p>

          <ul className="mt-6 space-y-3 text-sm text-muted">
            <li className="flex gap-3">
              <Check size={20} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent" />
              Describe the mood, colors or place you like
            </li>
            <li className="flex gap-3">
              <Check size={20} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent" />
              Choose phone, desktop or both
            </li>
            <li className="flex gap-3">
              <Check size={20} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent" />
              Optionally get an email when new wallpapers are added
            </li>
          </ul>
        </div>

        {status === 'sent' ? (
          <div
            role="status"
            className="flex flex-col items-center justify-center gap-3 text-center"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-ink">
              <Check size={28} strokeWidth={2} />
            </div>
            <h3 className="text-xl font-bold">Thanks, request received</h3>
            <p className="max-w-xs text-sm text-muted">
              We read every idea. If you asked for updates, you&rsquo;ll hear from us
              when new wallpapers land.
            </p>
            <button
              onClick={() => setStatus('idle')}
              className="mt-2 h-11 rounded-full border border-line px-5 text-sm font-medium transition hover:border-accent"
            >
              Send another
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            {/* Spam trap, hidden from people and screen readers */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />

            <div>
              <label htmlFor="req-email" className={label}>
                Email
              </label>
              <input
                id="req-email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className={field}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="req-theme" className={label}>
                  Theme
                </label>
                <select id="req-theme" name="theme" defaultValue="Nature" className={field}>
                  {themes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="req-device" className={label}>
                  Screen
                </label>
                <select id="req-device" name="device" defaultValue="Both" className={field}>
                  <option>Phone</option>
                  <option>Desktop</option>
                  <option>Both</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="req-idea" className={label}>
                Your idea
              </label>
              <textarea
                id="req-idea"
                name="idea"
                required
                rows={4}
                maxLength={500}
                placeholder="A quiet mountain lake at sunrise, soft orange and blue..."
                className={`${field} resize-none`}
              />
            </div>

            <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
              <input
                type="checkbox"
                name="updates"
                value="yes"
                className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--accent)]"
              />
              Email me when new wallpapers are added
            </label>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent text-sm font-semibold text-accent-ink transition hover:bg-accent-hover disabled:opacity-60"
            >
              <Send size={20} strokeWidth={1.75} />
              {status === 'sending' ? 'Sending...' : 'Send request'}
            </button>

            <p className="text-xs text-muted">
              We only use your email to reply to your request or send wallpaper updates.
            </p>
          </form>
        )}
      </div>
    </section>
  )
}
export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500 dark:border-white/10">
      © {new Date().getFullYear()} AIImageOasis. All wallpapers are AI generated.
    </footer>
  )
}
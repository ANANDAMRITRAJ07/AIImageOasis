export default function DeviceMockup({ item }) {
  const src = item.sizes.medium.url

  if (item.device === 'phone') {
    return (
      <div className="relative aspect-[9/19] w-[190px] overflow-hidden rounded-[2rem] border-[8px] border-neutral-800 bg-black shadow-2xl sm:w-[220px]">
        <img src={src} alt={`${item.title} on a phone`} className="h-full w-full object-cover" />
        <div className="absolute left-1/2 top-2 h-4 w-16 -translate-x-1/2 rounded-full bg-black" />
        <div className="absolute inset-x-0 top-12 text-center text-white drop-shadow-lg">
          <p className="text-xs font-medium">Friday, December 4</p>
          <p className="text-5xl font-light">9:41</p>
        </div>
        <div className="absolute bottom-2 left-1/2 h-1 w-20 -translate-x-1/2 rounded-full bg-white/70" />
      </div>
    )
  }

  return (
    <div className="w-full max-w-lg">
      <div className="relative aspect-[16/10] overflow-hidden rounded-t-xl border-[8px] border-b-0 border-neutral-800 bg-black shadow-2xl">
        <img src={src} alt={`${item.title} on a laptop`} className="h-full w-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 flex h-6 items-center justify-center gap-2 bg-black/40 backdrop-blur">
          <span className="h-3 w-3 rounded bg-white/70" />
          <span className="h-3 w-3 rounded bg-white/40" />
          <span className="h-3 w-3 rounded bg-white/40" />
        </div>
      </div>
      <div className="mx-[-3%] h-3 rounded-b-2xl bg-neutral-600" />
    </div>
  )
}
const ratios = ['6/10', '9/5.6', '6/10', '9/5.6', '9/5.6', '6/10', '6/10', '9/5.6']

export default function SkeletonGrid() {
  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
      {ratios.map((r, i) => (
        <div
          key={i}
          style={{ aspectRatio: r }}
          className="mb-4 break-inside-avoid animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800"
        />
      ))}
    </div>
  )
}
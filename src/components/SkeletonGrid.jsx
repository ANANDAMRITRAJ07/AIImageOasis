const ratios = ['6/10', '16/10', '6/10', '16/10', '16/10', '6/10', '6/10', '16/10']

export default function SkeletonGrid() {
  return (
    <div className="columns-2 gap-4 lg:columns-3 xl:columns-4">
      {ratios.map((r, i) => (
        <div
          key={i}
          style={{ aspectRatio: r }}
          className="mb-5 break-inside-avoid animate-pulse rounded-xl bg-surface"
        />
      ))}
    </div>
  )
}
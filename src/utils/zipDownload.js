import JSZip from 'jszip'
import { saveAs } from 'file-saver'

export async function downloadZip(items, tier, onProgress) {
  const zip = new JSZip()
  let done = 0

  await Promise.all(
    items.map(async (item) => {
      const res = await fetch(item.sizes[tier].url)
      if (!res.ok) throw new Error('Fetch failed')
      const name = item.title.replace(/\s+/g, '-').toLowerCase()
      zip.file(`aiimageoasis-${name}-${tier}.jpg`, await res.blob())
      done += 1
      onProgress?.(done, items.length)
    })
  )

  const blob = await zip.generateAsync({ type: 'blob' })
  saveAs(blob, `aiimageoasis-favorites-${tier}.zip`)
}
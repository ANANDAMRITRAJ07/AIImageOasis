import { useState } from 'react'

export function useScreen() {
  const [info] = useState(() => {
    if (typeof window === 'undefined') return null
    const dpr = window.devicePixelRatio || 1
    const w = Math.round(window.screen.width * dpr)
    const h = Math.round(window.screen.height * dpr)
    const long = Math.max(w, h)
    return {
      w,
      h,
      tier: long >= 1700 ? 'high' : long >= 1100 ? 'medium' : 'low',
      isPhone: Math.min(window.screen.width, window.screen.height) < 500,
    }
  })
  return info
}
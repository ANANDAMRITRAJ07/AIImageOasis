import { useCallback, useEffect, useState } from 'react'

const KEY = 'aiimageoasis:favorites'

export function useFavorites() {
  const [ids, setIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(ids))
    } catch {
      /* storage unavailable, ignore */
    }
  }, [ids])

  const toggle = useCallback((id) => {
    setIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }, [])

  const isFav = useCallback((id) => ids.includes(id), [ids])

  return { ids, toggle, isFav }
}
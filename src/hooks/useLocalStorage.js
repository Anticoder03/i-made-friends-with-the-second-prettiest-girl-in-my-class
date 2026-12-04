import { useCallback, useEffect, useRef, useState } from 'react'

const SYNC_EVENT = 'mwu:storage-sync'

function readValue(key, fallback) {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(key)
    if (raw == null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function useLocalStorage(key, initialValue) {
  const initialRef = useRef(initialValue)
  const [value, setValue] = useState(() => readValue(key, initialValue))
  const valueRef = useRef(value)
  valueRef.current = value

  useEffect(() => {
    const sync = (event) => {
      if (event.type === 'storage' && event.key !== key) return
      if (event.type === SYNC_EVENT && event.detail?.key !== key) return
      const next = readValue(key, initialRef.current)
      valueRef.current = next
      setValue(next)
    }
    window.addEventListener('storage', sync)
    window.addEventListener(SYNC_EVENT, sync)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener(SYNC_EVENT, sync)
    }
  }, [key])

  const set = useCallback(
    (next) => {
      const resolved = typeof next === 'function' ? next(valueRef.current) : next
      valueRef.current = resolved
      setValue(resolved)
      try {
        window.localStorage.setItem(key, JSON.stringify(resolved))
      } catch {
        // Storage can be unavailable in private contexts. Keep the in-memory state.
      }
      window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { key } }))
    },
    [key],
  )

  return [value, set]
}

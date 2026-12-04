export function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const whole = Math.floor(seconds)
  const minutes = Math.floor(whole / 60)
  const rest = whole % 60
  return `${minutes}:${String(rest).padStart(2, '0')}`
}

export function pad(value, length = 2) {
  return String(value).padStart(length, '0')
}

export function scrollToHash(hash, behavior = 'smooth') {
  if (!hash || typeof document === 'undefined') return
  const id = hash.replace('#', '')
  const element = document.getElementById(id)
  if (!element) return
  element.scrollIntoView({ behavior, block: 'start' })
}

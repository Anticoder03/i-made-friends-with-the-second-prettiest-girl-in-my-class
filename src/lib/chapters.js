import chapters from '../data/chapters.json'

export const allChapters = chapters
export const totalChapters = chapters.length
export const totalPages = chapters.reduce((sum, chapter) => sum + chapter.pages, 0)

export function getChapter(id) {
  return chapters.find((chapter) => chapter.id === id) ?? null
}

export function getChapterIndex(id) {
  return chapters.findIndex((chapter) => chapter.id === id)
}

export function getNextChapter(id) {
  const index = getChapterIndex(id)
  return index >= 0 && index < chapters.length - 1 ? chapters[index + 1] : null
}

export function getPreviousChapter(id) {
  const index = getChapterIndex(id)
  return index > 0 ? chapters[index - 1] : null
}

export function chapterLabel(chapter) {
  if (!chapter) return 'Chapter'
  return `Chapter ${chapter.numberLabel}`
}

export function pageSrc(chapterId, page) {
  return `/pages/${chapterId}/${String(page).padStart(3, '0')}.webp`
}

export function pageSize(chapter, page) {
  const size = chapter?.pageSizes?.[page - 1]
  if (!size) return { width: 900, height: 1350 }
  return { width: size[0], height: size[1] }
}

export function isSpread(chapter, page) {
  const { width, height } = pageSize(chapter, page)
  return width > height
}

export function clampPage(chapter, page) {
  const value = Number(page)
  if (!Number.isFinite(value)) return 1
  return Math.min(Math.max(1, Math.round(value)), chapter?.pages ?? 1)
}

export function progressPercent(page, total) {
  if (!total) return 0
  return Math.min(100, Math.max(0, ((page - 1) / Math.max(1, total - 1)) * 100))
}

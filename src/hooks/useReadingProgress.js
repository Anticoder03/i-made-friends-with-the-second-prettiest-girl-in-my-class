import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { getChapter } from '../lib/chapters'

const STORAGE_KEY = 'mwu:reading-progress:v1'
const EMPTY = { chapters: {}, lastRead: null }

export function useReadingProgress() {
  const [progress, setProgress] = useLocalStorage(STORAGE_KEY, EMPTY)

  const saveProgress = useCallback(
    (chapterId, page, total) => {
      const chapter = getChapter(chapterId)
      if (!chapter) return
      const safePage = Math.min(Math.max(1, Math.round(page)), total ?? chapter.pages)
      const totalPages = total ?? chapter.pages
      const now = Date.now()

      setProgress((previous) => {
        const current = previous ?? EMPTY
        const existing = current.chapters?.[chapterId]
        const nextEntry = {
          page: safePage,
          total: totalPages,
          completed: safePage >= totalPages,
          updatedAt: now,
        }
        // Avoid needless writes when the reader re-renders on the same page.
        if (
          existing &&
          existing.page === nextEntry.page &&
          existing.total === nextEntry.total &&
          existing.completed === nextEntry.completed
        ) {
          return current
        }
        return {
          chapters: { ...(current.chapters ?? {}), [chapterId]: nextEntry },
          lastRead: { id: chapterId, page: safePage, updatedAt: now },
        }
      })
    },
    [setProgress],
  )

  const getChapterProgress = useCallback(
    (chapterId) => progress?.chapters?.[chapterId] ?? null,
    [progress],
  )

  const lastReadChapter = progress?.lastRead?.id ? getChapter(progress.lastRead.id) : null
  const lastReadPage = progress?.lastRead?.page ?? 1

  const resetProgress = useCallback(() => setProgress(EMPTY), [setProgress])

  return {
    progress,
    saveProgress,
    getChapterProgress,
    lastReadChapter,
    lastReadPage,
    resetProgress,
  }
}

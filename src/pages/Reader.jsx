import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowLeftRight,
  BookOpen,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Rows3,
  Square,
} from 'lucide-react'
import {
  allChapters,
  chapterLabel,
  clampPage,
  getChapter,
  getNextChapter,
  getPreviousChapter,
  pageSrc,
  progressPercent,
} from '../lib/chapters'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useReadingProgress } from '../hooks/useReadingProgress'
import PageImage from '../components/reader/PageImage'
import EndOfChapter from '../components/reader/EndOfChapter'

const SETTINGS_KEY = 'mwu:reader-settings:v1'
const HEADER_OFFSET = 86

function chapterOptions() {
  return allChapters.map((chapter) => (
    <option key={chapter.id} value={chapter.id} className="bg-midnight text-cream">
      {chapterLabel(chapter)}
      {chapter.title ? ` · ${chapter.title}` : ''}
    </option>
  ))
}

export default function Reader() {
  const { chapterId } = useParams()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const chapter = getChapter(chapterId)
  const { saveProgress } = useReadingProgress()

  const [settings, setSettings] = useLocalStorage(SETTINGS_KEY, {
    mode: 'single',
    direction: 'rtl',
  })
  const mode = settings?.mode === 'scroll' ? 'scroll' : 'single'
  const direction = settings?.direction === 'ltr' ? 'ltr' : 'rtl'

  const urlPage = chapter ? clampPage(chapter, Number(searchParams.get('page')) || 1) : 1
  const [page, setPage] = useState(urlPage)
  const [endDismissed, setEndDismissed] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [scrollPage, setScrollPage] = useState(urlPage)

  const pageRef = useRef(page)
  pageRef.current = page
  const scrollRefs = useRef([])
  const areaRef = useRef(null)
  const touchRef = useRef(null)
  const swipedRef = useRef(false)

  const nextChapter = chapter ? getNextChapter(chapter.id) : null
  const previousChapter = chapter ? getPreviousChapter(chapter.id) : null
  const total = chapter?.pages ?? 1
  const percent = progressPercent(page, total)
  const atEnd = Boolean(chapter) && page >= total
  const atStart = page <= 1

  const updateSettings = useCallback(
    (patch) => {
      setSettings((current) => ({ ...(current ?? {}), ...patch }))
    },
    [setSettings],
  )

  /* Keep the URL, chapter navigation and local progress in step. */
  useEffect(() => {
    setPage((current) => (current === urlPage ? current : urlPage))
  }, [urlPage, chapterId])

  useEffect(() => {
    window.scrollTo(0, 0)
    scrollRefs.current = []
    setEndDismissed(false)
  }, [chapterId])

  useEffect(() => {
    if (!chapter) return
    document.title = `${chapterLabel(chapter)} — Midnight with Umi`
    return () => {
      document.title = 'Midnight with Umi — A Fan Reading Room'
    }
  }, [chapter])

  useEffect(() => {
    if (!chapter) return
    saveProgress(chapter.id, page, chapter.pages)
  }, [chapter, page, saveProgress])

  useEffect(() => {
    if (!chapter) return
    const current = Number(searchParams.get('page')) || 1
    if (current === page) return
    setSearchParams({ page: String(page) }, { replace: true })
  }, [page, chapter, searchParams, setSearchParams])

  useEffect(() => {
    if (page < total) setEndDismissed(false)
  }, [page, total])

  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  /* Warm the neighbouring pages so page turns feel immediate. */
  useEffect(() => {
    if (!chapter) return undefined
    const targets = [page - 1, page + 1, page + 2].filter((value) => value >= 1 && value <= total)
    const images = targets.map((value) => {
      const image = new Image()
      image.src = pageSrc(chapter.id, value)
      return image
    })
    return () => {
      images.length = 0
    }
  }, [chapter, page, total])

  const scrollToPageElement = useCallback((target) => {
    const element = scrollRefs.current[target - 1]
    if (!element) return
    const top = element.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
    window.scrollTo({ top, behavior: 'smooth' })
  }, [])

  const goToPage = useCallback(
    (target, options = {}) => {
      if (!chapter) return
      const next = clampPage(chapter, target)
      const shouldScroll = options.scroll !== false
      setPage(next)
      if (mode === 'scroll' && shouldScroll) {
        scrollToPageElement(next)
      } else if (shouldScroll) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    },
    [chapter, mode, scrollToPageElement],
  )

  const goNext = useCallback(() => {
    if (!chapter) return
    if (page >= total) {
      setEndDismissed(false)
      if (mode === 'scroll') window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
      return
    }
    goToPage(page + 1)
  }, [chapter, goToPage, mode, page, total])

  const goPrevious = useCallback(() => {
    if (!chapter) return
    goToPage(Math.max(1, page - 1))
  }, [chapter, goToPage, page])

  const openChapter = useCallback(
    (targetChapter) => {
      if (!targetChapter) return
      navigate(`/read/${targetChapter.id}?page=1`)
    },
    [navigate],
  )

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    } catch {
      // Fullscreen can be blocked by the browser. The reader still works.
    }
  }, [])

  /* Track the page currently under the reading line in continuous mode. */
  useEffect(() => {
    if (mode !== 'scroll' || !chapter) return undefined
    let frame = 0
    const update = () => {
      frame = 0
      const marker = window.scrollY + window.innerHeight * 0.36
      let best = 1
      scrollRefs.current.forEach((element, index) => {
        if (!element) return
        const top = element.getBoundingClientRect().top + window.scrollY
        if (top <= marker) best = index + 1
      })
      setScrollPage(best)
      setPage((current) => (current === best ? current : best))
    }
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [mode, chapter])

  /* Restore a saved page position when continuous mode opens. */
  useEffect(() => {
    if (mode !== 'scroll' || !chapter) return undefined
    const target = pageRef.current
    if (target <= 1) return undefined
    const timer = window.setTimeout(() => scrollToPageElement(target), 140)
    return () => window.clearTimeout(timer)
    // Only reposition when the mode or chapter changes, not on every scroll tick.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, chapterId, scrollToPageElement])

  useEffect(() => {
    if (mode === 'single') window.scrollTo(0, 0)
  }, [mode])

  /* Keyboard navigation. Arrows follow the reading direction. */
  useEffect(() => {
    const onKeyDown = (event) => {
      const target = event.target
      if (target instanceof HTMLElement) {
        const tag = target.tagName.toLowerCase()
        if (tag === 'input' || tag === 'select' || tag === 'textarea' || target.isContentEditable) {
          return
        }
      }
      if (event.metaKey || event.ctrlKey || event.altKey) return

      const nextKey = direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
      const previousKey = direction === 'rtl' ? 'ArrowRight' : 'ArrowLeft'

      if (event.key === nextKey) {
        event.preventDefault()
        goNext()
      } else if (event.key === previousKey) {
        event.preventDefault()
        goPrevious()
      } else if (event.key === ' ' || event.key === 'PageDown') {
        if (mode === 'scroll' && event.key === ' ') return
        event.preventDefault()
        if (event.shiftKey) goPrevious()
        else goNext()
      } else if (event.key === 'PageUp') {
        event.preventDefault()
        goPrevious()
      } else if (event.key === 'Home') {
        event.preventDefault()
        goToPage(1)
      } else if (event.key === 'End') {
        event.preventDefault()
        goToPage(total)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [direction, goNext, goPrevious, goToPage, mode, total])

  const handleAreaClick = (event) => {
    if (swipedRef.current) {
      swipedRef.current = false
      return
    }
    if (!areaRef.current || mode !== 'single') return
    const rect = areaRef.current.getBoundingClientRect()
    const x = event.clientX - rect.left
    if (x < rect.width * 0.32) {
      if (direction === 'rtl') goNext()
      else goPrevious()
    } else if (x > rect.width * 0.68) {
      if (direction === 'rtl') goPrevious()
      else goNext()
    }
  }

  const handleTouchStart = (event) => {
    if (mode !== 'single' || event.touches.length !== 1) return
    touchRef.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    }
    swipedRef.current = false
  }

  const handleTouchEnd = (event) => {
    if (!touchRef.current || mode !== 'single') return
    const start = touchRef.current
    touchRef.current = null
    const touch = event.changedTouches[0]
    if (!touch) return
    const dx = touch.clientX - start.x
    const dy = touch.clientY - start.y
    if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.4) return
    swipedRef.current = true
    const swipedLeft = dx < 0
    if (direction === 'rtl') {
      if (swipedLeft) goNext()
      else goPrevious()
    } else if (swipedLeft) {
      goPrevious()
    } else {
      goNext()
    }
  }

  const NextIcon = direction === 'rtl' ? ChevronLeft : ChevronRight
  const PreviousIcon = direction === 'rtl' ? ChevronRight : ChevronLeft

  const pageNumbers = useMemo(
    () => Array.from({ length: total }, (_, index) => index + 1),
    [total],
  )

  if (!chapter) {
    return (
      <div className="flex min-h-[100svh] flex-col bg-[#0b1422] text-cream">
        <header className="flex h-16 items-center gap-3 border-b border-cream/10 px-4 sm:px-6">
          <Link
            to="/read"
            className="grid h-9 w-9 place-items-center rounded-full border border-cream/15 text-cream/70 transition hover:border-umi/50 hover:text-cream"
            aria-label="Back to the chapter library"
          >
            <ArrowLeft size={17} />
          </Link>
          <span className="font-display text-lg">Midnight with Umi</span>
        </header>
        <div className="container-x flex flex-1 flex-col items-center justify-center py-24 text-center">
          <p className="font-display text-[clamp(4rem,14vw,9rem)] leading-none text-cream/[0.06]">404</p>
          <p className="eyebrow -mt-2 text-umi-300">Chapter not found</p>
          <h1 className="mt-5 max-w-xl text-[clamp(1.9rem,4.2vw,3.2rem)] leading-tight">
            This chapter isn’t on the shelf.
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/45">
            The chapter number may be wrong, or the link may be out of date. The library has every
            available chapter.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/read"
              className="inline-flex items-center gap-2 rounded-full bg-umi px-5 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-midnight transition hover:bg-sunset hover:text-cream"
            >
              <BookOpen size={14} />
              Open the library
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-cream/70 transition hover:border-umi/50 hover:text-cream"
            >
              Back home
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[100svh] bg-[#0b1422] text-cream">
      <a
        href="#reader-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-umi focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-midnight"
      >
        Skip to the page
      </a>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-cream/10 bg-midnight/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1700px] items-center gap-1.5 px-2 sm:gap-3 sm:px-6">
          <Link
            to="/read"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-cream/15 text-cream/70 transition hover:border-umi/50 hover:bg-umi/10 hover:text-cream"
            aria-label="Back to the chapter library"
            title="Chapter library"
          >
            <ArrowLeft size={17} />
          </Link>

          <div className="min-w-0 flex-1 sm:flex-none">
            <label htmlFor="chapter-select" className="sr-only">
              Choose a chapter
            </label>
            <select
              id="chapter-select"
              value={chapter.id}
              onChange={(event) => {
                const target = getChapter(event.target.value)
                openChapter(target)
              }}
              className="h-9 w-full max-w-[190px] truncate rounded-full border border-cream/15 bg-cream/[0.06] px-3 text-[11px] font-medium text-cream outline-none transition hover:border-umi/40 focus:border-umi sm:max-w-[280px]"
            >
              {chapterOptions()}
            </select>
          </div>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <div className="hidden items-center gap-2 rounded-full border border-cream/10 bg-cream/[0.04] px-3 py-1.5 md:flex">
              <Bookmark size={12} className="text-umi-300" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-cream/55">
                Page {page} / {total}
              </span>
            </div>

            <button
              type="button"
              onClick={() => openChapter(previousChapter)}
              disabled={!previousChapter}
              className="hidden h-9 w-9 place-items-center rounded-full border border-cream/15 text-cream/65 transition hover:border-umi/50 hover:text-cream disabled:cursor-not-allowed disabled:opacity-30 lg:grid"
              aria-label="Previous chapter"
              title={previousChapter ? chapterLabel(previousChapter) : 'No previous chapter'}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => openChapter(nextChapter)}
              disabled={!nextChapter}
              className="hidden h-9 w-9 place-items-center rounded-full border border-cream/15 text-cream/65 transition hover:border-umi/50 hover:text-cream disabled:cursor-not-allowed disabled:opacity-30 lg:grid"
              aria-label="Next chapter"
              title={nextChapter ? chapterLabel(nextChapter) : 'No next chapter'}
            >
              <ChevronRight size={16} />
            </button>

            <button
              type="button"
              onClick={() => updateSettings({ mode: mode === 'single' ? 'scroll' : 'single' })}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-cream/15 px-2.5 text-cream/70 transition hover:border-umi/50 hover:bg-umi/10 hover:text-cream sm:px-3"
              aria-pressed={mode === 'scroll'}
              title={mode === 'single' ? 'Switch to continuous scroll' : 'Switch to single page'}
            >
              {mode === 'single' ? <Rows3 size={15} /> : <Square size={14} />}
              <span className="hidden text-[9px] font-semibold uppercase tracking-[0.14em] xl:inline">
                {mode === 'single' ? 'Scroll' : 'Single'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => updateSettings({ direction: direction === 'rtl' ? 'ltr' : 'rtl' })}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-cream/15 px-2.5 text-cream/70 transition hover:border-umi/50 hover:bg-umi/10 hover:text-cream sm:px-3"
              aria-pressed={direction === 'rtl'}
              title={direction === 'rtl' ? 'Reading right to left' : 'Reading left to right'}
            >
              <ArrowLeftRight size={14} />
              <span className="hidden text-[9px] font-bold uppercase tracking-[0.12em] sm:inline">
                {direction === 'rtl' ? 'RTL' : 'LTR'}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="grid h-9 w-9 place-items-center rounded-full border border-cream/15 text-cream/65 transition hover:border-umi/50 hover:bg-umi/10 hover:text-cream"
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            >
              {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>
          </div>
        </div>
        <div className="h-[2px] w-full bg-cream/[0.06]">
          <div
            className="h-full bg-umi transition-[width] duration-300"
            style={{ width: `${Math.max(2, percent)}%` }}
          />
        </div>
      </header>

      <main id="reader-main" className="pt-16">
        {mode === 'single' ? (
          <div
            ref={areaRef}
            role="group"
            aria-label={`${chapterLabel(chapter)}, page ${page} of ${total}. Use the arrow keys to turn pages.`}
            onClick={handleAreaClick}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="flex min-h-[calc(100svh-4rem)] items-center justify-center px-2 pb-28 pt-6 sm:px-8 sm:pt-8"
          >
            <div className="relative flex w-full items-center justify-center">
              <PageImage chapter={chapter} page={page} eager />
              <span className="pointer-events-none absolute inset-y-0 left-0 hidden w-[16%] items-center justify-start pl-2 text-cream/0 transition group-hover:text-cream/20 sm:flex" />
            </div>
          </div>
        ) : (
          <div className="mx-auto flex max-w-[1500px] flex-col gap-4 px-1.5 pb-32 pt-4 sm:gap-6 sm:px-6 sm:pt-6">
            {pageNumbers.map((pageNumber) => (
              <div
                key={pageNumber}
                ref={(element) => {
                  scrollRefs.current[pageNumber - 1] = element
                }}
                id={`page-${pageNumber}`}
                className="scroll-mt-24"
              >
                <PageImage
                  chapter={chapter}
                  page={pageNumber}
                  variant="scroll"
                  eager={pageNumber <= 2}
                />
                <p className="mt-2 text-center text-[9px] font-semibold uppercase tracking-[0.24em] text-cream/25">
                  {pageNumber}
                </p>
              </div>
            ))}

            <EndOfChapter chapter={chapter} nextChapter={nextChapter} />
          </div>
        )}
      </main>

      <AnimatePresence>
        {mode === 'single' && atEnd && !endDismissed && (
          <div onClick={(event) => event.stopPropagation()}>
            <EndOfChapter
              fixed
              chapter={chapter}
              nextChapter={nextChapter}
              onDismiss={() => setEndDismissed(true)}
              onNext={nextChapter ? () => openChapter(nextChapter) : undefined}
            />
          </div>
        )}
      </AnimatePresence>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-cream/10 bg-midnight/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1700px] items-center gap-2 px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] sm:gap-4 sm:px-6">
          <button
            type="button"
            onClick={goPrevious}
            disabled={atStart}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-cream/15 text-cream/70 transition hover:border-umi/50 hover:bg-umi/10 hover:text-cream disabled:cursor-not-allowed disabled:opacity-25"
            aria-label="Previous page"
            title="Previous page"
          >
            <PreviousIcon size={18} />
          </button>

          <div className="min-w-0 flex-1">
            <input
              type="range"
              min="1"
              max={total}
              step="1"
              value={page}
              onChange={(event) => goToPage(Number(event.target.value))}
              className="range-umi w-full cursor-pointer"
              style={{
                background: `linear-gradient(to right, #D98F9B ${percent}%, rgba(245,235,221,0.18) ${percent}%)`,
              }}
              aria-label={`Page ${page} of ${total}`}
            />
            <div className="mt-1.5 flex items-center justify-between gap-3 text-[9px] tabular-nums text-cream/35">
              <span className="inline-flex items-center gap-1.5">
                <span className="text-cream/65">
                  {page}
                </span>
                <span>/ {total}</span>
                {mode === 'scroll' && (
                  <span className="hidden text-cream/25 sm:inline">· scroll mode</span>
                )}
              </span>
              <span className="inline-flex items-center gap-1.5">
                {atEnd ? (
                  <>
                    <Check size={11} className="text-umi" />
                    End of chapter
                  </>
                ) : (
                  <>
                    <Bookmark size={10} className="text-umi/70" />
                    Saved
                  </>
                )}
                <span className="hidden sm:inline">· {Math.round(percent)}%</span>
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={goNext}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-cream/15 text-cream/70 transition hover:border-umi/50 hover:bg-umi/10 hover:text-cream"
            aria-label={atEnd ? 'Show end of chapter' : 'Next page'}
            title={atEnd ? 'End of chapter' : 'Next page'}
          >
            <NextIcon size={18} />
          </button>
        </div>
      </div>

      <span className="sr-only" aria-live="polite">
        {chapterLabel(chapter)}, page {page} of {total}
      </span>
    </div>
  )
}

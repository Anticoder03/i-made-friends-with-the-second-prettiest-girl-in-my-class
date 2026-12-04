import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDownUp,
  ArrowRight,
  BookOpen,
  Bookmark,
  Check,
  ChevronRight,
  Clock3,
  LayoutGrid,
  List,
  Play,
  RotateCcw,
  Search,
  SearchX,
  Sparkles,
  X,
} from 'lucide-react'
import {
  allChapters,
  chapterLabel,
  progressPercent,
  totalChapters,
  totalPages,
} from '../lib/chapters'
import { useReadingProgress } from '../hooks/useReadingProgress'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'unread', label: 'Unread' },
  { id: 'reading', label: 'Reading' },
  { id: 'completed', label: 'Completed' },
]

function chapterState(entry) {
  if (!entry) return 'unread'
  return entry.completed ? 'completed' : 'reading'
}

function StateBadge({ state }) {
  if (state === 'completed') {
    return (
      <span className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-sunset">
        <Check size={11} />
        Read
      </span>
    )
  }
  if (state === 'reading') {
    return (
      <span className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-umi-600">
        <Clock3 size={11} />
        Reading
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-muted/50">
      <BookOpen size={11} />
      Unread
    </span>
  )
}

export default function Library() {
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useState('asc')
  const [view, setView] = useState('grid')
  const searchRef = useRef(null)
  const { progress, lastReadChapter, lastReadPage } = useReadingProgress()

  const entries = progress?.chapters ?? {}
  const lastEntry = lastReadChapter ? entries[lastReadChapter.id] : null
  const resumePage = lastEntry?.completed ? 1 : lastReadPage
  const resumeHref = lastReadChapter
    ? `/read/${lastReadChapter.id}?page=${resumePage}`
    : '/read/ch-001'

  useEffect(() => {
    document.title = 'The Reading Room — Midnight with Umi'
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target
      if (target instanceof HTMLElement) {
        const tag = target.tagName.toLowerCase()
        if (tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable) return
      }
      event.preventDefault()
      searchRef.current?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const counts = useMemo(() => {
    const base = { all: allChapters.length, unread: 0, reading: 0, completed: 0 }
    for (const chapter of allChapters) {
      const state = chapterState(entries[chapter.id])
      base[state] += 1
    }
    return base
  }, [entries])

  const visibleChapters = useMemo(() => {
    const term = deferredQuery.trim().toLowerCase()
    let list = allChapters.filter((chapter) => {
      const entry = entries[chapter.id]
      const state = chapterState(entry)
      if (filter !== 'all' && state !== filter) return false
      if (!term) return true
      return (
        chapter.numberLabel.toLowerCase().includes(term) ||
        chapter.id.toLowerCase().includes(term) ||
        (chapter.title ?? '').toLowerCase().includes(term) ||
        `chapter ${chapter.numberLabel}`.includes(term)
      )
    })
    list = [...list].sort((a, b) => (sort === 'asc' ? a.number - b.number : b.number - a.number))
    return list
  }, [deferredQuery, entries, filter, sort])

  const clearSearch = () => {
    setQuery('')
    searchRef.current?.focus()
  }

  const resetFilters = () => {
    setQuery('')
    setFilter('all')
    setSort('asc')
  }

  return (
    <div className="bg-cream">
      <section className="relative overflow-hidden bg-midnight pb-14 pt-28 text-cream sm:pb-16 sm:pt-32 lg:pb-20">
        <img
          src="/art/hero.webp"
          alt=""
          width="1800"
          height="1350"
          className="absolute inset-0 h-full w-full object-cover object-[62%_center] opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-midnight via-midnight/95 to-midnight/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-midnight/40" />
        <div className="grain-overlay" />
        <div className="pointer-events-none absolute -right-8 top-16 font-jp text-[12rem] leading-none text-cream/[0.03]">
          全話
        </div>

        <div className="container-x relative z-10">
          <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 text-umi-300">
                <span className="h-px w-9 bg-current opacity-60" />
                <span className="eyebrow">Chapter library · 全話</span>
              </div>
              <h1 className="mt-5 max-w-3xl text-[clamp(2.6rem,5.6vw,5.2rem)] font-medium leading-[0.96] tracking-[-0.04em]">
                The Reading <span className="italic text-umi-200">Room.</span>
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-cream/60 sm:text-base">
                Every chapter, one quiet shelf. Read right to left, save your place, and come back
                whenever the week gets too loud.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/40">
                <span>{totalChapters} chapters</span>
                <span className="h-1 w-1 rounded-full bg-umi/60" />
                <span>{totalPages.toLocaleString()} pages</span>
                <span className="h-1 w-1 rounded-full bg-umi/60" />
                <span className="inline-flex items-center gap-1.5">
                  <Bookmark size={11} />
                  Progress saved locally
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Link
                to={resumeHref}
                className="group block rounded-2xl border border-cream/15 bg-cream/[0.06] p-4 backdrop-blur-xl transition duration-500 hover:border-umi/40 hover:bg-cream/[0.09] sm:p-5"
              >
                <div className="flex gap-4">
                  <div className="relative h-[124px] w-[86px] shrink-0 overflow-hidden rounded-lg border border-cream/15 bg-cream/5">
                    <img
                      src={lastReadChapter?.cover ?? '/thumbs/ch-001.webp'}
                      alt=""
                      width="86"
                      height="124"
                      className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-midnight/50 to-transparent" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[8px] font-semibold uppercase tracking-[0.24em] text-umi-300">
                      {lastReadChapter
                        ? lastEntry?.completed
                          ? 'Read again'
                          : 'Pick up where you left off'
                        : 'Start here'}
                    </p>
                    <h2 className="mt-2 font-display text-2xl leading-tight text-cream">
                      {lastReadChapter ? chapterLabel(lastReadChapter) : 'Chapter 1'}
                    </h2>
                    <p className="mt-1 truncate text-[10px] text-cream/40">
                      {lastReadChapter?.title ?? 'Fellow Enthusiasts'} ·{' '}
                      {lastReadChapter?.pages ?? 28} pages
                    </p>
                    {lastReadChapter && (
                      <>
                        <div className="mt-3 h-1 overflow-hidden rounded-full bg-cream/10">
                          <div
                            className="h-full rounded-full bg-umi"
                            style={{
                              width: `${Math.max(
                                4,
                                progressPercent(resumePage, lastReadChapter.pages),
                              )}%`,
                            }}
                          />
                        </div>
                        <p className="mt-1.5 text-[9px] text-cream/35">
                          Page {resumePage} of {lastReadChapter.pages}
                        </p>
                      </>
                    )}
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-umi-200 transition group-hover:text-cream">
                      {lastReadChapter ? 'Continue reading' : 'Open Chapter 1'}
                      <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="sticky top-[64px] z-30 border-b border-line bg-cream/95 backdrop-blur-xl">
        <div className="container-x py-3.5">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <label className="relative block w-full sm:w-64">
                <Search
                  size={15}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted/60"
                />
                <input
                  ref={searchRef}
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search by chapter number…"
                  className="h-10 w-full rounded-full border border-line bg-card pl-9 pr-14 text-xs text-midnight outline-none transition placeholder:text-muted/50 focus:border-umi focus:ring-2 focus:ring-umi/15 [&::-webkit-search-cancel-button]:hidden"
                  aria-label="Search chapters"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="absolute right-2.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-muted transition hover:bg-cream-200 hover:text-midnight"
                    aria-label="Clear search"
                  >
                    <X size={13} />
                  </button>
                ) : (
                  <span className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-line bg-cream px-1.5 py-0.5 text-[9px] text-muted/50 sm:block">
                    /
                  </span>
                )}
              </label>

              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter chapters">
                {filters.map((item) => {
                  const active = filter === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFilter(item.id)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.14em] transition ${
                        active
                          ? 'border-midnight bg-midnight text-cream'
                          : 'border-line bg-card text-muted hover:border-midnight/25 hover:text-midnight'
                      }`}
                    >
                      {item.label}
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[8px] ${
                          active ? 'bg-cream/15 text-cream/70' : 'bg-cream text-muted/60'
                        }`}
                      >
                        {counts[item.id]}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 sm:justify-start">
              <button
                type="button"
                onClick={() => setSort((value) => (value === 'asc' ? 'desc' : 'asc'))}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-card px-3.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-muted transition hover:border-midnight/25 hover:text-midnight"
                aria-label={`Sort chapters ${sort === 'asc' ? 'descending' : 'ascending'}`}
              >
                <ArrowDownUp size={13} />
                <span className="hidden sm:inline">{sort === 'asc' ? 'Oldest first' : 'Newest first'}</span>
                <span className="sm:hidden">{sort === 'asc' ? '1–75' : '75–1'}</span>
              </button>

              <div className="flex items-center gap-1 rounded-full border border-line bg-card p-1" role="group" aria-label="Layout">
                <button
                  type="button"
                  onClick={() => setView('grid')}
                  aria-pressed={view === 'grid'}
                  aria-label="Grid view"
                  className={`grid h-8 w-8 place-items-center rounded-full transition ${
                    view === 'grid' ? 'bg-midnight text-cream' : 'text-muted hover:text-midnight'
                  }`}
                >
                  <LayoutGrid size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setView('list')}
                  aria-pressed={view === 'list'}
                  aria-label="List view"
                  className={`grid h-8 w-8 place-items-center rounded-full transition ${
                    view === 'list' ? 'bg-midnight text-cream' : 'text-muted hover:text-midnight'
                  }`}
                >
                  <List size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="container-x py-8 sm:py-10">
        <div className="flex flex-wrap items-center justify-between gap-3" aria-live="polite">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted/60">
            Showing {visibleChapters.length} of {totalChapters} chapters
          </p>
          <p className="text-[10px] text-muted/45">
            {filter === 'all' ? 'All chapters' : filters.find((item) => item.id === filter)?.label}
            {deferredQuery.trim() ? ` · “${deferredQuery.trim()}”` : ''}
          </p>
        </div>

        {visibleChapters.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-card px-6 py-20 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-cream text-muted">
              <SearchX size={22} />
            </span>
            <h2 className="mt-5 font-display text-2xl text-midnight">No chapters on this shelf.</h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
              Try a different chapter number or clear the filters to see the full library again.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-midnight px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-cream transition hover:bg-umi hover:text-midnight"
            >
              <RotateCcw size={13} />
              Reset filters
            </button>
          </div>
        ) : view === 'grid' ? (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 sm:gap-5">
            {visibleChapters.map((chapter) => {
              const entry = entries[chapter.id]
              const state = chapterState(entry)
              const startPage = entry && !entry.completed ? entry.page : 1
              const percent = entry ? progressPercent(entry.page, chapter.pages) : 0
              return (
                <Link
                  key={chapter.id}
                  to={`/read/${chapter.id}?page=${startPage}`}
                  className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-card transition duration-500 hover:-translate-y-1 hover:border-umi/40 hover:shadow-card"
                  aria-label={`Read ${chapterLabel(chapter)}${chapter.title ? `, ${chapter.title}` : ''}`}
                  style={{ contentVisibility: 'auto', containIntrinsicSize: '320px 520px' }}
                >
                  <div className="relative aspect-[2/3] overflow-hidden bg-cream-200">
                    <img
                      src={chapter.cover}
                      alt={`${chapterLabel(chapter)} cover`}
                      width="460"
                      height="690"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-[0.9s] ease-silk group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-midnight/5 to-midnight/20" />
                    <span className="absolute left-2.5 top-2.5 rounded-full border border-cream/20 bg-midnight/55 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.14em] text-cream/80 backdrop-blur-sm">
                      Ch. {chapter.numberLabel}
                    </span>
                    {state === 'completed' && (
                      <span className="absolute right-2.5 top-2.5 grid h-7 w-7 place-items-center rounded-full bg-umi text-midnight shadow-[0_0_18px_rgba(217,143,155,0.4)]">
                        <Check size={13} strokeWidth={2.6} />
                      </span>
                    )}
                    {state === 'reading' && (
                      <span className="absolute right-2.5 top-2.5 grid h-7 w-7 place-items-center rounded-full border border-cream/25 bg-midnight/55 text-umi-200 backdrop-blur-sm">
                        <Clock3 size={12} />
                      </span>
                    )}
                    <span className="absolute inset-0 grid place-items-center opacity-0 transition duration-300 group-hover:opacity-100">
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-umi text-midnight shadow-[0_0_30px_rgba(217,143,155,0.4)]">
                        {state === 'completed' ? <RotateCcw size={16} /> : <Play size={16} fill="currentColor" className="ml-0.5" />}
                      </span>
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-3">
                      <p className="text-[8px] font-semibold uppercase tracking-[0.18em] text-cream/55">
                        {state === 'unread' ? 'Ready to read' : state === 'completed' ? 'Finished' : 'In progress'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-3.5 sm:p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <h2 className="font-display text-xl leading-none text-midnight sm:text-2xl">
                        {chapter.numberLabel}
                      </h2>
                      <span className="text-[8px] font-semibold uppercase tracking-[0.16em] text-muted/45">
                        {chapter.pages} pp
                      </span>
                    </div>
                    <p className="mt-1.5 truncate text-[10px] text-muted">
                      {chapter.title ?? `Chapter ${chapter.numberLabel}`}
                    </p>
                    <div className="mt-auto pt-4">
                      <div className="flex items-center justify-between">
                        <StateBadge state={state} />
                        {entry && (
                          <span className="text-[8px] tabular-nums text-muted/45">
                            {Math.round(percent)}%
                          </span>
                        )}
                      </div>
                      <div className="mt-2 h-1 overflow-hidden rounded-full bg-cream-200">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            state === 'completed' ? 'bg-sunset' : 'bg-umi'
                          }`}
                          style={{ width: `${state === 'completed' ? 100 : Math.max(0, percent)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        ) : (
          <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-card">
            {visibleChapters.map((chapter) => {
              const entry = entries[chapter.id]
              const state = chapterState(entry)
              const startPage = entry && !entry.completed ? entry.page : 1
              const percent = entry ? progressPercent(entry.page, chapter.pages) : 0
              return (
                <Link
                  key={chapter.id}
                  to={`/read/${chapter.id}?page=${startPage}`}
                  className="group flex items-center gap-4 border-b border-line px-3.5 py-3 transition last:border-b-0 hover:bg-cream-50 sm:gap-5 sm:px-5"
                >
                  <div className="relative h-[78px] w-[54px] shrink-0 overflow-hidden rounded-md border border-line bg-cream-200">
                    <img
                      src={chapter.cover}
                      alt=""
                      width="54"
                      height="78"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-lg text-midnight sm:text-xl">
                        Chapter {chapter.numberLabel}
                      </span>
                      {chapter.title && (
                        <span className="hidden truncate text-[11px] text-muted sm:inline">
                          {chapter.title}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-[10px] text-muted/60">
                      {chapter.pages} pages {entry ? `· page ${entry.page}` : ''}
                    </p>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="h-1 max-w-[180px] flex-1 overflow-hidden rounded-full bg-cream-200">
                        <div
                          className={`h-full rounded-full ${state === 'completed' ? 'bg-sunset' : 'bg-umi'}`}
                          style={{ width: `${state === 'completed' ? 100 : percent}%` }}
                        />
                      </div>
                      <StateBadge state={state} />
                    </div>
                  </div>
                  <span className="hidden text-[9px] font-semibold uppercase tracking-[0.16em] text-muted/40 sm:block">
                    {entry ? `${Math.round(percent)}%` : 'New'}
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-muted transition group-hover:border-umi/40 group-hover:bg-umi group-hover:text-midnight">
                    <ChevronRight size={15} />
                  </span>
                </Link>
              )
            })}
          </div>
        )}

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="inline-flex items-center gap-2 text-[10px] text-muted/55">
            <Sparkles size={12} className="text-umi" />
            Progress is stored in this browser. No account, no tracking.
          </p>
          <Link
            to="/"
            className="text-[9px] font-semibold uppercase tracking-[0.18em] text-muted transition hover:text-midnight"
          >
            Back to the story
          </Link>
        </div>
      </section>
    </div>
  )
}

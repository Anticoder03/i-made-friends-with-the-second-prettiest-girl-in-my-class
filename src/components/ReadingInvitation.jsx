import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Bookmark, Sparkles } from 'lucide-react'
import { allChapters, chapterLabel, totalChapters, totalPages } from '../lib/chapters'
import { useReadingProgress } from '../hooks/useReadingProgress'
import Magnetic from './Magnetic'
import Reveal from './Reveal'

const coverPicks = [
  { src: '/art/about-cover.webp', alt: 'Chapter 1 color cover', rotate: '-rotate-6', margin: '-mr-5 sm:-mr-7' },
  {
    src: `/thumbs/${allChapters[Math.floor(allChapters.length / 2)]?.id ?? 'ch-010'}.webp`,
    alt: 'A later chapter cover',
    rotate: 'rotate-0',
    margin: '',
  },
  {
    src: `/thumbs/${allChapters[Math.floor(allChapters.length * 0.78)]?.id ?? 'ch-30.1'}.webp`,
    alt: 'A later chapter cover',
    rotate: 'rotate-6',
    margin: '-ml-5 sm:-ml-7',
  },
]

export default function ReadingInvitation() {
  const { lastReadChapter, lastReadPage } = useReadingProgress()
  const resumeHref = lastReadChapter
    ? `/read/${lastReadChapter.id}?page=${lastReadPage}`
    : '/read/ch-001'

  return (
    <section className="relative overflow-hidden bg-[#EBC9CE] py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute -left-10 top-1/2 -translate-y-1/2 font-jp text-[16rem] leading-none text-midnight/[0.035]">
        読
      </div>
      <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 translate-x-1/3 rounded-full bg-cream/30 blur-3xl" />

      <div className="container-x relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Reveal>
            <div className="flex items-center gap-3 text-midnight/65">
              <span className="h-px w-9 bg-current opacity-50" />
              <span className="eyebrow">The reading room · 読書室</span>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 max-w-2xl text-[clamp(2rem,4.4vw,3.8rem)] leading-[1.02] tracking-[-0.025em] text-midnight">
              {totalChapters} chapters, waiting on the{' '}
              <span className="italic text-midnight/70">shelf.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-midnight/65">
              A calm, right-to-left reader for the user-provided chapters. Choose single-page or
              continuous scroll, switch reading direction, and pick up exactly where you left off.
              Your progress is saved on this device.
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-midnight/50">
              <span>{totalChapters} chapters</span>
              <span className="h-1 w-1 rounded-full bg-midnight/30" />
              <span>{totalPages.toLocaleString()} pages</span>
              <span className="h-1 w-1 rounded-full bg-midnight/30" />
              <span className="inline-flex items-center gap-1.5">
                <Bookmark size={11} />
                Progress saved
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Magnetic className="w-full sm:w-auto" strength={0.16}>
                <Link
                  to={resumeHref}
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-midnight px-6 py-3.5 text-[10px] font-bold uppercase tracking-[0.16em] text-cream transition-colors duration-300 hover:bg-sunset sm:w-auto"
                >
                  <BookOpen size={14} />
                  {lastReadChapter
                    ? `Continue ${chapterLabel(lastReadChapter)}`
                    : 'Start Chapter 1'}
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </Magnetic>
              <Link
                to="/read"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-midnight/20 px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-midnight transition hover:border-midnight/45 hover:bg-midnight/5"
              >
                Browse all chapters
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={0.16} y={30}>
            <div className="relative mx-auto flex max-w-md items-center justify-center py-6">
              <div className="absolute h-56 w-56 rounded-full bg-cream/40 blur-2xl" />
              {coverPicks.map((cover, index) => (
                <div
                  key={cover.src + index}
                  className={`relative w-[30%] shrink-0 overflow-hidden rounded-lg border border-cream/70 bg-card p-1 shadow-[0_30px_60px_-30px_rgba(25,40,63,0.55)] transition duration-500 hover:-translate-y-2 hover:rotate-0 ${cover.rotate} ${cover.margin} ${
                    index === 1 ? 'z-20 w-[34%] -translate-y-3' : 'z-10'
                  }`}
                >
                  <img
                    src={cover.src}
                    alt={cover.alt}
                    width="460"
                    height="690"
                    loading="lazy"
                    className="h-auto w-full rounded-[5px] object-cover"
                  />
                </div>
              ))}
              <div className="absolute -bottom-2 right-0 z-30 rounded-xl border border-midnight/10 bg-card px-4 py-3 shadow-card sm:right-4">
                <div className="flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.18em] text-sunset">
                  <Sparkles size={11} />
                  {lastReadChapter ? 'Welcome back' : 'New reader'}
                </div>
                <p className="mt-1 font-display text-base text-midnight">
                  {lastReadChapter
                    ? `${chapterLabel(lastReadChapter)} · page ${lastReadPage}`
                    : 'Chapter 1 is open'}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

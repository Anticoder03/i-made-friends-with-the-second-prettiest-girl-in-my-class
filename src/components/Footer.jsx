import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight, BookOpen, Heart } from 'lucide-react'
import { navLinks, series } from '../data/site'
import { chapterLabel } from '../lib/chapters'
import { useReadingProgress } from '../hooks/useReadingProgress'
import ScrollLink from './ScrollLink'

function BackToTop({ light = false }) {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] transition ${
        light ? 'text-cream/45 hover:text-cream' : 'text-muted hover:text-midnight'
      }`}
    >
      Back to top
      <span
        className={`grid h-8 w-8 place-items-center rounded-full border transition group-hover:-translate-y-1 ${
          light ? 'border-cream/15 group-hover:border-umi/50' : 'border-line group-hover:border-midnight/30'
        }`}
      >
        <ArrowUp size={14} />
      </span>
    </button>
  )
}

export default function Footer({ compact = false }) {
  const { lastReadChapter, lastReadPage } = useReadingProgress()

  if (compact) {
    return (
      <footer className="border-t border-line bg-cream">
        <div className="container-x flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-midnight font-display text-[10px] text-cream">
              MU
            </span>
            <div>
              <Link to="/" className="font-display text-base text-midnight hover:text-sunset">
                Midnight with Umi
              </Link>
              <p className="mt-0.5 text-[10px] text-muted">An unofficial fan reading room.</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <Link to="/read" className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted hover:text-midnight">
              Reading room
            </Link>
            <BackToTop />
          </div>
        </div>
      </footer>
    )
  }

  return (
    <footer className="relative overflow-hidden bg-midnight text-cream">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(217,143,155,0.13),transparent_34%),radial-gradient(circle_at_82%_80%,rgba(169,185,203,0.09),transparent_38%)]" />
      <div className="grain-overlay" />

      <div className="container-x relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-cream/25 bg-cream/5 font-display text-sm">
                MU
              </span>
              <span className="font-display text-2xl">Midnight with Umi</span>
            </Link>
            <p className="mt-6 max-w-md font-jp text-sm leading-relaxed text-twilight-200/60">
              {series.jpTitle}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/50">
              A quiet corner for Maki, Umi, and the small moments that make a friendship feel like
              the beginning of something more.
            </p>
            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-umi/20 bg-umi/10 px-3.5 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-umi-200">
              <Heart size={12} className="fill-umi/30" />
              Fan-made · Non-commercial
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow text-cream/35">Explore</p>
            <ul className="mt-5 space-y-3.5">
              {[...navLinks, { label: 'Moments', href: '#moments' }].map((link) => (
                <li key={link.href}>
                  <ScrollLink
                    href={link.href}
                    className="text-sm text-cream/55 transition hover:text-umi-200"
                  >
                    {link.label}
                  </ScrollLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow text-cream/35">Read</p>
            <ul className="mt-5 space-y-3.5">
              <li>
                <Link to="/read" className="text-sm text-cream/55 transition hover:text-umi-200">
                  Chapter library
                </Link>
              </li>
              <li>
                <Link to="/read/ch-001" className="text-sm text-cream/55 transition hover:text-umi-200">
                  Start from Chapter 1
                </Link>
              </li>
              {lastReadChapter && (
                <li>
                  <Link
                    to={`/read/${lastReadChapter.id}?page=${lastReadPage}`}
                    className="inline-flex items-start gap-1.5 text-sm text-umi-200 transition hover:text-cream"
                  >
                    <span>
                      Continue {chapterLabel(lastReadChapter)}
                      <span className="mt-0.5 block text-[10px] text-cream/35">
                        Page {lastReadPage}
                      </span>
                    </span>
                    <ArrowUpRight size={13} className="mt-0.5 shrink-0" />
                  </Link>
                </li>
              )}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-cream/35">A note</p>
            <p className="mt-5 text-sm leading-relaxed text-cream/50">
              This site was built out of appreciation for the series. No ads, no tracking, no
              pretend playlists—just the art, the story, and a place to read.
            </p>
            <div className="mt-7">
              <BackToTop light />
            </div>
            <p className="mt-8 font-jp text-[11px] tracking-[0.3em] text-cream/20">
              金曜日の放課後
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-cream/10 pt-8">
          <p className="max-w-4xl text-[11px] leading-relaxed text-cream/40">{series.disclaimer}</p>
          <div className="mt-6 flex flex-col gap-3 text-[10px] uppercase tracking-[0.16em] text-cream/30 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Midnight with Umi. Fan project.</p>
            <p>
              Manga art © {series.author}, {series.originalStory}, {series.characterDesign}.
              Chapters provided by the site owner.
            </p>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden border-t border-cream/[0.06]">
        <p
          aria-hidden="true"
          className="pointer-events-none select-none whitespace-nowrap py-6 text-center font-display text-[clamp(4rem,13vw,12rem)] leading-[0.75] text-cream/[0.035]"
        >
          Midnight with Umi
        </p>
      </div>
    </footer>
  )
}

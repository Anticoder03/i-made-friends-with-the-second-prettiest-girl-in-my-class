import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Sparkles, Users } from 'lucide-react'
import StarField from './StarField'
import Magnetic from './Magnetic'
import { chapterLabel, progressPercent, totalChapters, totalPages } from '../lib/chapters'
import { useReadingProgress } from '../hooks/useReadingProgress'

const ease = [0.22, 1, 0.36, 1]

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.18 },
  },
}

const item = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}

const line = {
  hidden: { y: '110%' },
  visible: { y: '0%', transition: { duration: 0.95, ease } },
}

export default function Hero() {
  const reduceMotion = useReducedMotion()
  const { lastReadChapter, lastReadPage } = useReadingProgress()
  const resumeHref = lastReadChapter
    ? `/read/${lastReadChapter.id}?page=${lastReadPage}`
    : '/read/ch-001'
  const resumePercent = lastReadChapter
    ? progressPercent(lastReadPage, lastReadChapter.pages)
    : 0

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-midnight text-cream">
      <div className="absolute inset-0">
        <img
          src="/art/hero.webp"
          alt=""
          width="1800"
          height="1350"
          fetchPriority="high"
          className={`h-full w-full object-cover object-[58%_center] ${
            reduceMotion ? '' : 'animate-drift'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-midnight via-midnight/90 to-midnight/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/10 to-midnight/45" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_36%,rgba(217,143,155,0.2),transparent_32%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(11,20,34,0.5)_100%)]" />
        <div className="grain-overlay" />
      </div>

      <StarField className="absolute inset-0 h-full w-full opacity-70" />

      <div className="container-x relative z-10 flex flex-1 flex-col justify-center pb-28 pt-32 sm:pb-32 sm:pt-36 lg:pb-36">
        <motion.div
          variants={reduceMotion ? undefined : container}
          initial={reduceMotion ? false : 'hidden'}
          animate="visible"
          className="max-w-5xl"
        >
          <motion.div variants={reduceMotion ? undefined : item} className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/[0.06] px-3.5 py-2 text-[9px] font-semibold uppercase tracking-[0.24em] text-cream/70 backdrop-blur-sm">
              <Sparkles size={12} className="text-umi-300" />
              A fan-made reading room
            </span>
            <span className="font-jp text-[11px] tracking-[0.28em] text-cream/35">
              二人だけの秘密
            </span>
          </motion.div>

          <h1 className="mt-8 max-w-[15ch] text-[clamp(2.75rem,6.2vw,6.9rem)] font-medium leading-[0.93] tracking-[-0.045em]">
            <span className="block overflow-hidden pb-1">
              <motion.span variants={reduceMotion ? undefined : line} className="block">
                Sometimes, the best
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span variants={reduceMotion ? undefined : line} className="block">
                stories begin with an
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                variants={reduceMotion ? undefined : line}
                className="block italic text-umi-200"
              >
                unexpected friendship.
              </motion.span>
            </span>
          </h1>

          <motion.p
            variants={reduceMotion ? undefined : item}
            className="mt-7 max-w-xl text-[15px] leading-relaxed text-cream/65 sm:text-base"
          >
            Maki keeps to the edges of the classroom. Umi is the girl everyone notices. One shared
            love of B-grade movies begins a quiet friendship that neither of them saw coming.
          </motion.p>

          <motion.div
            variants={reduceMotion ? undefined : item}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Magnetic className="w-full sm:w-auto" strength={0.18}>
              <a
                href="#story"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-umi px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.16em] text-midnight transition-colors duration-300 hover:bg-sunset hover:text-cream sm:w-auto"
              >
                Explore Their Story
                <ArrowDown
                  size={15}
                  strokeWidth={2.2}
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </a>
            </Magnetic>
            <Magnetic className="w-full sm:w-auto" strength={0.18}>
              <a
                href="#characters"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-cream/25 bg-cream/[0.06] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-cream backdrop-blur-sm transition duration-300 hover:border-umi/60 hover:bg-umi/10 sm:w-auto"
              >
                Meet The Characters
                <Users size={15} strokeWidth={1.8} className="text-umi-200" />
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            variants={reduceMotion ? undefined : item}
            className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-[11px] text-cream/45"
          >
            <Link
              to={resumeHref}
              className="group inline-flex items-center gap-2 font-medium text-cream/75 transition hover:text-umi-200"
            >
              <BookOpen size={14} className="text-umi-300" />
              {lastReadChapter
                ? `Continue ${chapterLabel(lastReadChapter)} · page ${lastReadPage}`
                : 'Begin with Chapter 1'}
              <ArrowRight
                size={13}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <span className="hidden h-3 w-px bg-cream/15 sm:block" />
            <span>{totalChapters} chapters</span>
            <span className="h-1 w-1 rounded-full bg-umi/60" />
            <span>{totalPages.toLocaleString()} pages</span>
            <span className="h-1 w-1 rounded-full bg-umi/60" />
            <span className="inline-flex items-center gap-1.5">
              <ArrowRight size={11} className="rotate-180" />
              Read right to left
            </span>
          </motion.div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-8 left-6 z-10 hidden items-center gap-3 sm:flex lg:left-12 xl:left-16">
        <span className="relative flex h-12 w-5 items-start justify-center rounded-full border border-cream/20">
          <motion.span
            className="mt-1.5 h-1.5 w-1.5 rounded-full bg-umi"
            animate={reduceMotion ? undefined : { y: [0, 24, 0], opacity: [1, 0.25, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
        <span className="text-[8px] font-semibold uppercase tracking-[0.28em] text-cream/35">
          Scroll to begin
        </span>
      </div>

      <div className="absolute bottom-8 right-6 z-10 hidden w-[320px] xl:right-12 2xl:right-16 md:block">
        <Link
          to={resumeHref}
          className="group block rounded-2xl border border-cream/15 bg-midnight/55 p-3.5 backdrop-blur-xl transition duration-500 hover:border-umi/40 hover:bg-midnight/70"
        >
          <div className="flex items-center gap-3.5">
            <div className="relative h-[74px] w-[54px] shrink-0 overflow-hidden rounded-lg border border-cream/15 bg-cream/5">
              <img
                src={lastReadChapter?.cover ?? '/thumbs/ch-001.webp'}
                alt=""
                width="54"
                height="74"
                className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight/50 to-transparent" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[8px] font-semibold uppercase tracking-[0.24em] text-umi-300">
                {lastReadChapter ? 'Pick up where you left off' : 'Start reading'}
              </p>
              <p className="mt-1.5 truncate font-display text-lg text-cream">
                {lastReadChapter ? chapterLabel(lastReadChapter) : 'Chapter 1'}
              </p>
              <p className="mt-0.5 text-[10px] text-cream/40">
                {lastReadChapter
                  ? `Page ${lastReadPage} of ${lastReadChapter.pages}`
                  : `${lastReadChapter?.pages ?? 28} pages · Fellow Enthusiasts`}
              </p>
              {lastReadChapter && (
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-cream/10">
                  <div
                    className="h-full rounded-full bg-umi transition-all duration-500"
                    style={{ width: `${Math.max(4, resumePercent)}%` }}
                  />
                </div>
              )}
            </div>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-umi text-midnight transition duration-300 group-hover:bg-cream">
              <ArrowUpRight size={15} />
            </span>
          </div>
        </Link>
      </div>

      <div className="pointer-events-none absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-4 xl:right-8 xl:flex">
        <span className="h-14 w-px bg-gradient-to-b from-transparent via-cream/25 to-transparent" />
        <span className="vertical-jp text-[9px] tracking-[0.45em] text-cream/30">金曜日の放課後</span>
        <span className="h-1.5 w-1.5 rounded-full bg-umi/80" />
        <span className="h-14 w-px bg-gradient-to-b from-transparent via-cream/25 to-transparent" />
      </div>
    </section>
  )
}

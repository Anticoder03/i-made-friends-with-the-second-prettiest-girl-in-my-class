import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { series } from '../data/site'
import { totalChapters, totalPages } from '../lib/chapters'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return undefined
    const context = gsap.context(() => {
      gsap.to('[data-parallax="slow"]', {
        yPercent: -5,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      })
      gsap.to('[data-parallax="fast"]', {
        yPercent: 9,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      })
    }, sectionRef)
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 300)
    return () => {
      window.clearTimeout(refresh)
      context.revert()
    }
  }, [reduceMotion])

  return (
    <section
      id="story"
      ref={sectionRef}
      className="paper-texture relative scroll-mt-24 overflow-hidden bg-cream py-20 sm:py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute -left-28 top-24 h-72 w-72 rounded-full border border-line/70" />
      <div className="pointer-events-none absolute -left-20 top-32 h-52 w-52 rounded-full border border-line/50" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 translate-x-1/3 rounded-full bg-umi/[0.06] blur-3xl" />

      <div className="container-x relative z-10 grid gap-20 lg:grid-cols-12 lg:items-center lg:gap-14">
        <div className="relative mx-auto w-full max-w-[560px] pb-16 lg:col-span-6 lg:max-w-none lg:pb-0">
          <div className="pointer-events-none absolute -left-8 top-16 hidden items-center gap-3 lg:flex">
            <span className="h-24 w-px bg-line" />
            <span className="vertical-jp text-[10px] tracking-[0.45em] text-muted/60">二番目に可愛い</span>
          </div>

          <div data-parallax="slow" className="relative z-10 mx-auto w-[88%] -rotate-2 sm:w-[80%] lg:w-[76%]">
            <div className="overflow-hidden rounded-[1.6rem] border border-line bg-card p-2 shadow-soft">
              <div className="overflow-hidden rounded-[1.15rem]">
                <img
                  src="/art/about-cover.webp"
                  alt="The color cover of the first chapter, featuring Umi and Maki"
                  width="900"
                  height="1350"
                  loading="lazy"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
            <div className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 rounded-sm bg-umi/35 backdrop-blur-sm" />
            <div className="absolute -right-3 -top-3 rounded-full border border-line bg-card px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.2em] text-muted shadow-sm">
              Vol. 01
            </div>
          </div>

          <div
            data-parallax="fast"
            className="absolute -bottom-2 right-0 z-20 w-[54%] rotate-3 sm:-bottom-6 sm:right-2 sm:w-[48%] lg:-right-4 lg:bottom-2 lg:w-[44%]"
          >
            <div className="overflow-hidden rounded-xl border border-line bg-card p-1.5 shadow-card">
              <img
                src="/art/about-spread.webp"
                alt="A color spread of Umi, Maki, and a phone screen"
                width="1800"
                height="1350"
                loading="lazy"
                className="h-auto w-full rounded-lg object-cover"
              />
            </div>
          </div>

          <div className="absolute -left-2 bottom-0 z-30 hidden w-[190px] rounded-xl border border-line bg-card p-4 shadow-card sm:block lg:-left-6 lg:bottom-4">
            <div className="flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.2em] text-sunset">
              <BookOpen size={11} />
              Chapter 01
            </div>
            <p className="mt-2 font-display text-lg leading-tight text-midnight">Fellow Enthusiasts</p>
            <p className="mt-1.5 text-[10px] text-muted">28 pages · color opening</p>
            <div className="mt-3 h-px w-full bg-line" />
            <p className="mt-2.5 font-quote text-xs italic text-muted">A quiet beginning.</p>
          </div>

          <div className="absolute -bottom-1 left-1/2 -z-10 h-[70%] w-[72%] -translate-x-1/2 rounded-[50%] bg-umi/10 blur-3xl" />
        </div>

        <div className="lg:col-span-6 lg:pl-4 xl:pl-10">
          <SectionHeading
            eyebrow="The story · 物語"
            title={
              <>
                Two people who weren’t supposed to{' '}
                <span className="italic text-sunset">notice each other.</span>
              </>
            }
          />

          <Reveal delay={0.12}>
            <p className="mt-7 font-jp text-[13px] leading-relaxed text-muted/80">
              {series.jpTitle}
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-muted/55">{series.romaji}</p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-8 space-y-5 text-[15px] leading-[1.85] text-charcoal/80 sm:text-base">
              <p>
                Maki Maehara knows how to be alone. He takes the quiet route, keeps his head down,
                and lets the school day pass around him. Umi Asanagi is the opposite—cheerful,
                popular, and always at the center of the room.
              </p>
              <p>
                Then a shared love of B-grade movies turns a chance encounter into something
                smaller and stranger: a friendship that happens on Fridays, away from the crowd,
                where neither of them has to perform.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-7 flex flex-wrap gap-2">
              {series.genre.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line bg-card/70 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <blockquote className="mt-9 border-l-2 border-umi pl-5">
              <p className="font-quote text-[clamp(1.35rem,2.4vw,1.8rem)] italic leading-snug text-midnight">
                “A quiet Friday evening, a warm room, a shared movie, and two people slowly becoming
                important to each other.”
              </p>
              <footer className="mt-3 text-[9px] font-semibold uppercase tracking-[0.22em] text-muted/60">
                An original note for this fan project
              </footer>
            </blockquote>
          </Reveal>

          <Reveal delay={0.36}>
            <div className="mt-9 grid grid-cols-3 gap-4 border-y border-line py-5">
              <div>
                <p className="font-display text-2xl text-midnight">{totalChapters}</p>
                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Chapters
                </p>
              </div>
              <div className="border-x border-line px-4">
                <p className="font-display text-2xl text-midnight">{totalPages.toLocaleString()}</p>
                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Pages
                </p>
              </div>
              <div className="pl-2">
                <p className="font-display text-2xl text-midnight">01</p>
                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Story
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.42}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/read"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-midnight px-6 py-3.5 text-[10px] font-bold uppercase tracking-[0.16em] text-cream transition-colors duration-300 hover:bg-umi hover:text-midnight"
              >
                <BookOpen size={14} />
                Open the reading room
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
              <Link
                to="/read/ch-001"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-card px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-midnight transition hover:border-midnight/25"
              >
                <Sparkles size={14} className="text-sunset" />
                Start Chapter 1
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

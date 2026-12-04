import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  CalendarDays,
  Coffee,
  Film,
  Heart,
  Sparkles,
  Star,
} from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { closingQuote, timeline } from '../data/site'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

gsap.registerPlugin(ScrollTrigger)

const icons = { Sparkles, Film, CalendarDays, Coffee, Heart }
const ease = [0.22, 1, 0.36, 1]

export default function Timeline() {
  const sectionRef = useRef(null)
  const lineRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return undefined
    const context = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 62%',
            end: 'bottom 68%',
            scrub: 0.8,
          },
        },
      )
    }, sectionRef)
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 300)
    return () => {
      window.clearTimeout(refresh)
      context.revert()
    }
  }, [reduceMotion])

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="paper-texture relative scroll-mt-24 overflow-hidden bg-cream py-20 sm:py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute left-1/2 top-24 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-umi/[0.055] blur-3xl" />

      <div className="container-x relative z-10">
        <SectionHeading
          eyebrow="Their story · ふたりの時間"
          title={
            <>
              It starts with a shared <span className="italic text-sunset">shelf.</span>
            </>
          }
          description="Not a grand confession. Not a dramatic rescue. Just the slow, ordinary architecture of two people deciding to keep showing up for each other."
          align="center"
          className="mx-auto"
        />

        <div className="relative mx-auto mt-16 max-w-5xl lg:mt-24">
          <div className="absolute bottom-0 left-[19px] top-0 w-px bg-line lg:left-1/2 lg:-translate-x-1/2" />
          <div
            ref={lineRef}
            className="reading-progress absolute bottom-0 left-[19px] top-0 w-px origin-top lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="space-y-10 lg:space-y-4">
            {timeline.map((step, index) => {
              const Icon = icons[step.icon] ?? Sparkles
              const isLeft = index % 2 === 0
              return (
                <div
                  key={step.number}
                  className="relative grid gap-6 lg:grid-cols-[1fr_72px_1fr] lg:items-center"
                >
                  <div className="absolute left-[19px] top-1 z-10 -translate-x-1/2 lg:static lg:col-start-2 lg:row-start-1 lg:translate-x-0">
                    <span className="relative grid h-10 w-10 place-items-center rounded-full border border-line bg-card text-sunset shadow-[0_0_0_6px_rgba(245,235,221,1)] lg:h-[52px] lg:w-[52px]">
                      <Icon size={17} strokeWidth={1.7} />
                      <span className="absolute inset-0 -z-10 rounded-full bg-umi/20 blur-md" />
                    </span>
                  </div>

                  <motion.article
                    initial={reduceMotion ? false : { opacity: 0, x: isLeft ? -34 : 34, y: 14 }}
                    whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.75, ease }}
                    className={`group ml-12 rounded-2xl border border-line bg-card p-6 shadow-[0_20px_50px_-36px_rgba(25,40,63,0.35)] transition duration-500 hover:-translate-y-1 hover:border-umi/30 hover:shadow-card sm:p-7 lg:ml-0 ${
                      isLeft
                        ? 'lg:col-start-1 lg:row-start-1 lg:mr-10 lg:text-right'
                        : 'lg:col-start-3 lg:row-start-1 lg:ml-10'
                    }`}
                  >
                    <div
                      className={`flex items-center gap-3 ${
                        isLeft ? 'lg:justify-end' : ''
                      }`}
                    >
                      <span className="font-display text-xs italic text-sunset/70">{step.number}</span>
                      <span className="h-px w-6 bg-line" />
                      <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-muted/65">
                        {step.tag}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-[clamp(1.4rem,2.4vw,2rem)] leading-tight text-midnight">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">{step.text}</p>
                    <span className="mt-5 block h-px w-10 bg-umi/50 transition-all duration-500 group-hover:w-16 lg:inline-block" />
                  </motion.article>

                  <div
                    className={`hidden lg:row-start-1 lg:block ${
                      isLeft ? 'lg:col-start-3' : 'lg:col-start-1'
                    }`}
                  />
                </div>
              )
            })}
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-20 max-w-3xl text-center lg:mt-24">
            <span className="mx-auto grid h-10 w-10 place-items-center rounded-full border border-line bg-card text-umi">
              <Star size={15} className="fill-umi/20" />
            </span>
            <p className="mt-5 font-quote text-[clamp(1.6rem,3.2vw,2.6rem)] italic leading-snug text-midnight">
              “{closingQuote}”
            </p>
            <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.24em] text-muted/55">
              An original note · not a chapter guide
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

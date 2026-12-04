import { motion, useReducedMotion } from 'framer-motion'
import { Film, Footprints, Moon, Sparkles } from 'lucide-react'
import { moments } from '../data/site'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

const icons = { Film, Moon, Footprints }
const ease = [0.22, 1, 0.36, 1]

const tones = {
  pink: {
    card: 'bg-[#F0CDD2] text-midnight border-umi/30',
    icon: 'bg-midnight text-cream',
    line: 'bg-midnight/15',
    tag: 'text-midnight/55',
  },
  blue: {
    card: 'bg-twilight/35 text-midnight border-twilight/50',
    icon: 'bg-midnight text-cream',
    line: 'bg-midnight/15',
    tag: 'text-midnight/55',
  },
  cream: {
    card: 'bg-card text-midnight border-line',
    icon: 'bg-umi text-midnight',
    line: 'bg-line',
    tag: 'text-muted',
  },
}

export default function Moments() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="moments"
      className="paper-texture relative scroll-mt-24 overflow-hidden bg-cream py-20 sm:py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute right-0 top-1/4 h-80 w-80 translate-x-1/3 rounded-full bg-umi/[0.08] blur-3xl" />

      <div className="container-x relative z-10">
        <SectionHeading
          eyebrow="Favorite moments · 余韻"
          title={
            <>
              The parts that stay after the{' '}
              <span className="italic text-sunset">page turns.</span>
            </>
          }
          description="Not the plot points. The temperature of the room. The pause before a reply. The way an ordinary Friday can start to feel like the best part of the week."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12">
          {moments.map((moment, index) => {
            const Icon = icons[moment.icon] ?? Sparkles
            const tone = tones[moment.tone] ?? tones.cream
            const spans = [
              'lg:col-span-5 lg:min-h-[340px]',
              'lg:col-span-4 lg:min-h-[340px]',
              'lg:col-span-3 lg:min-h-[340px]',
            ]
            return (
              <motion.article
                key={moment.number}
                initial={reduceMotion ? false : { opacity: 0, y: 26 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.75, delay: index * 0.08, ease }}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border p-6 transition duration-500 hover:-translate-y-1.5 hover:shadow-card sm:p-7 ${tone.card} ${spans[index]}`}
              >
                <div className="flex items-start justify-between">
                  <span className="font-display text-sm italic opacity-50">{moment.number}</span>
                  <span
                    className={`grid h-10 w-10 place-items-center rounded-full transition duration-500 group-hover:rotate-6 ${tone.icon}`}
                  >
                    <Icon size={16} strokeWidth={1.8} />
                  </span>
                </div>
                <div className="mt-auto pt-14">
                  <h3 className="font-display text-[clamp(1.5rem,2.6vw,2.15rem)] leading-tight">
                    {moment.title}
                  </h3>
                  <p className="mt-3 max-w-xs font-quote text-lg italic leading-snug opacity-75">
                    {moment.text}
                  </p>
                  <div className={`mt-5 h-px w-10 transition-all duration-500 group-hover:w-16 ${tone.line}`} />
                  <p className={`mt-3 text-[8px] font-semibold uppercase tracking-[0.2em] ${tone.tag}`}>
                    An original caption
                  </p>
                </div>
              </motion.article>
            )
          })}
        </div>

        <Reveal delay={0.08}>
          <div className="relative mt-4 overflow-hidden rounded-2xl border border-line bg-midnight lg:mt-4">
            <img
              src="/art/gallery-spread.webp"
              alt=""
              width="1800"
              height="1350"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-[58%_center] opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-midnight via-midnight/85 to-midnight/30" />
            <div className="grain-overlay" />
            <div className="relative flex min-h-[300px] flex-col justify-center px-6 py-12 sm:px-10 lg:px-14">
              <span className="eyebrow text-umi-300">An interlude</span>
              <p className="mt-4 max-w-2xl font-quote text-[clamp(1.7rem,3.6vw,3rem)] italic leading-snug text-cream">
                “The best part of the week was never the movie. It was the person beside you.”
              </p>
              <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.22em] text-cream/35">
                An original note for this fan project
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

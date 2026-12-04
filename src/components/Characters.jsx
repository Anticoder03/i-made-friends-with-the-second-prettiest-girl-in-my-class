import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Quote, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { characters } from '../data/site'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

const ease = [0.22, 1, 0.36, 1]

const accentMap = {
  pink: {
    line: 'bg-umi',
    text: 'text-umi-600',
    chip: 'bg-umi/15 text-umi-600 border-umi/20',
    glow: 'bg-umi/15',
  },
  twilight: {
    line: 'bg-twilight-500',
    text: 'text-twilight-500',
    chip: 'bg-twilight/20 text-midnight/70 border-twilight/30',
    glow: 'bg-twilight/15',
  },
}

export default function Characters() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="characters"
      className="relative scroll-mt-24 overflow-hidden bg-midnight py-20 text-cream sm:py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(169,185,203,0.1),transparent_34%),radial-gradient(circle_at_88%_78%,rgba(217,143,155,0.12),transparent_38%)]" />
      <div className="grain-overlay" />
      <div className="pointer-events-none absolute -right-16 top-24 font-jp text-[14rem] leading-none text-cream/[0.025]">
        登場人物
      </div>

      <div className="container-x relative z-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Meet the characters · 登場人物"
            title={
              <>
                Two worlds, one quiet <span className="italic text-umi-200">orbit.</span>
              </>
            }
            description="One is used to being seen. The other is used to being missed. Their friendship begins somewhere in the middle—on a Friday, with a movie neither of them has to explain."
            tone="dark"
          />
          <Reveal delay={0.18} className="shrink-0">
            <Link
              to="/read"
              className="group inline-flex items-center gap-2 rounded-full border border-cream/20 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/70 transition hover:border-umi/60 hover:bg-umi/10 hover:text-cream"
            >
              Read their story
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-2 lg:gap-8">
          {characters.map((character, index) => {
            const accent = accentMap[character.accent] ?? accentMap.pink
            return (
              <motion.article
                key={character.id}
                initial={reduceMotion ? false : { opacity: 0, y: 34 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.8, delay: index * 0.1, ease }}
                className="group relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-card text-midnight shadow-[0_40px_90px_-50px_rgba(0,0,0,0.75)] transition-transform duration-500 hover:-translate-y-1.5"
              >
                <div className="relative h-[360px] overflow-hidden bg-cream-200 sm:h-[430px] lg:h-[500px]">
                  <motion.img
                    src={character.image}
                    alt={`${character.name} from the manga`}
                    width="860"
                    height="1200"
                    loading="lazy"
                    style={{ objectPosition: character.imagePosition }}
                    className="h-full w-full object-cover transition-transform duration-[1.1s] ease-silk group-hover:scale-[1.045]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-midnight/20 via-transparent to-transparent" />

                  <div className="absolute left-5 top-5 flex items-center gap-3 sm:left-6 sm:top-6">
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-cream/40 bg-midnight/35 font-display text-sm text-cream backdrop-blur-md">
                      {character.index}
                    </span>
                    <span className="rounded-full border border-cream/30 bg-midnight/30 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.2em] text-cream/80 backdrop-blur-md">
                      {character.role}
                    </span>
                  </div>

                  <span className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full border border-midnight/10 bg-card/80 font-jp text-xl text-midnight/70 backdrop-blur-md sm:right-6 sm:top-6">
                    {character.kanji}
                  </span>

                  <div className={`absolute bottom-0 left-0 h-1 w-24 ${accent.line}`} />
                </div>

                <div className="relative p-6 sm:p-8 lg:p-9">
                  <div className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full blur-3xl ${accent.glow}`} />

                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <div>
                      <h3 className="text-[clamp(1.8rem,3vw,2.6rem)] leading-none text-midnight">
                        {character.name}
                      </h3>
                      <p className="mt-2 font-jp text-sm text-muted">{character.jp}</p>
                    </div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-muted/55">
                      {character.reading}
                    </p>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-charcoal/75">{character.description}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {character.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full border px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.16em] ${accent.chip}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 border-l-2 border-line pl-4">
                    <Quote size={14} className={accent.text} />
                    <p className="mt-1.5 font-quote text-lg italic leading-snug text-midnight/80">
                      {character.quote}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                    <p className="inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-muted">
                      <Sparkles size={12} className={accent.text} />
                      {character.note}
                    </p>
                    <span className="text-[8px] uppercase tracking-[0.2em] text-muted/40">
                      0{index + 1} / 02
                    </span>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        <Reveal delay={0.12}>
          <p className="mt-8 max-w-2xl text-[10px] leading-relaxed text-cream/30">
            Character descriptions follow the series’ official premise and the details supplied for
            this fan project. They are not a substitute for the manga.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

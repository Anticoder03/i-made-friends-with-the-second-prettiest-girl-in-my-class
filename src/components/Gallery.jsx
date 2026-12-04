import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Expand, Sparkles } from 'lucide-react'
import { galleryFilters, galleryItems } from '../data/site'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import Lightbox from './Lightbox'

const ease = [0.22, 1, 0.36, 1]

export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const [activeIndex, setActiveIndex] = useState(null)
  const reduceMotion = useReducedMotion()

  const filtered = useMemo(
    () =>
      filter === 'All'
        ? galleryItems
        : galleryItems.filter((item) => item.category === filter),
    [filter],
  )

  const close = () => setActiveIndex(null)
  const next = () =>
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % filtered.length,
    )
  const previous = () =>
    setActiveIndex((current) =>
      current === null ? null : (current - 1 + filtered.length) % filtered.length,
    )

  return (
    <section
      id="gallery"
      className="paper-texture relative scroll-mt-24 overflow-hidden bg-card py-20 sm:py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute -right-20 top-20 h-72 w-72 rounded-full bg-twilight/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-20 h-80 w-80 rounded-full bg-umi/[0.07] blur-3xl" />

      <div className="container-x relative z-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Manga gallery · 頁の記憶"
            title={
              <>
                Moments worth <span className="italic text-sunset">lingering on.</span>
              </>
            }
            description="A small selection of pages from the chapters—color openings, quiet glances, and the spaces between the panels. Select an image to view it full-size."
          />
          <Reveal delay={0.15} className="shrink-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-cream px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-muted">
              <Expand size={13} className="text-sunset" />
              Click to expand
            </span>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center gap-2 border-y border-line py-4">
            <span className="mr-2 text-[8px] font-semibold uppercase tracking-[0.24em] text-muted/50">
              Filter
            </span>
            {galleryFilters.map((name) => {
              const active = filter === name
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => setFilter(name)}
                  aria-pressed={active}
                  className={`rounded-full border px-3.5 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] transition duration-300 ${
                    active
                      ? 'border-umi bg-umi text-midnight'
                      : 'border-line bg-cream text-muted hover:border-midnight/20 hover:text-midnight'
                  }`}
                >
                  {name}
                </button>
              )
            })}
            <span className="ml-auto hidden items-center gap-2 text-[9px] text-muted/50 sm:flex">
              <Sparkles size={12} className="text-umi" />
              {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
            </span>
          </div>
        </Reveal>

        <motion.div
          key={filter}
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3"
        >
          {filtered.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-xl border border-line bg-cream text-left shadow-[0_16px_40px_-32px_rgba(25,40,63,0.45)] transition duration-500 hover:-translate-y-1 hover:border-umi/40 hover:shadow-card"
              aria-label={`Open ${item.title}`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.src}
                  alt={item.title}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  className="h-auto w-full object-cover transition duration-[0.9s] ease-silk group-hover:scale-[1.035]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-midnight/10 to-transparent opacity-90 transition duration-500 group-hover:from-midnight/95" />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <span className="inline-flex rounded-full border border-cream/25 bg-cream/10 px-2.5 py-1 text-[7px] font-semibold uppercase tracking-[0.18em] text-cream/80 backdrop-blur-sm">
                    {item.category}
                  </span>
                  <h3 className="mt-2.5 font-display text-lg leading-tight text-cream sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 max-h-0 overflow-hidden text-[11px] leading-relaxed text-cream/60 opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:opacity-100">
                    {item.caption}
                  </p>
                </div>
                <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full border border-cream/20 bg-midnight/35 text-cream/70 opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100">
                  <Expand size={13} />
                </span>
                <span className="absolute left-3 top-3 font-display text-[10px] italic text-cream/50">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
            </button>
          ))}
        </motion.div>

        <Reveal delay={0.08}>
          <p className="mt-4 max-w-3xl text-[10px] leading-relaxed text-muted/60">
            Artwork is taken from the user-provided manga chapters. Manga art © {`Rin Ono, Takata, Azuri Hyuga`}.
            Captions and section copy are original to this fan project.
          </p>
        </Reveal>
      </div>

      <Lightbox
        items={filtered}
        index={activeIndex}
        onClose={close}
        onNext={next}
        onPrevious={previous}
      />
    </section>
  )
}

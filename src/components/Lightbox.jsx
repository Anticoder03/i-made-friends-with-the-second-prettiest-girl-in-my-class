import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useScrollLock } from '../hooks/useScrollLock'

const ease = [0.22, 1, 0.36, 1]

export default function Lightbox({ items, index, onClose, onNext, onPrevious }) {
  const closeRef = useRef(null)
  const item = items[index]
  useScrollLock(Boolean(item))

  useEffect(() => {
    if (!item) return undefined
    const previous = document.activeElement
    closeRef.current?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onNext()
      if (event.key === 'ArrowLeft') onPrevious()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [item, onClose, onNext, onPrevious])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Artwork preview: ${item.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[90] flex flex-col bg-midnight/95 text-cream backdrop-blur-xl"
          onClick={onClose}
        >
          <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8 sm:py-5">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 font-display text-[11px]">
                MU
              </span>
              <div>
                <p className="text-[8px] font-semibold uppercase tracking-[0.24em] text-umi-300">
                  Manga gallery
                </p>
                <p className="mt-0.5 text-[10px] text-cream/40">
                  {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </p>
              </div>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream transition hover:border-umi/60 hover:bg-umi/10"
              aria-label="Close artwork preview"
            >
              <X size={19} />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-4 pb-2 sm:px-16">
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                onPrevious()
              }}
              className="absolute left-2 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-cream/20 bg-midnight/60 text-cream transition hover:border-umi/60 hover:bg-umi/15 sm:left-5 sm:h-12 sm:w-12"
              aria-label="Previous artwork"
            >
              <ChevronLeft size={20} />
            </button>

            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease }}
              className="relative flex max-h-full items-center justify-center"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={item.src}
                alt={item.title}
                width={item.width}
                height={item.height}
                className="max-h-[calc(100svh-13.5rem)] max-w-[min(88vw,1100px)] rounded-md object-contain shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)]"
              />
            </motion.div>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                onNext()
              }}
              className="absolute right-2 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-cream/20 bg-midnight/60 text-cream transition hover:border-umi/60 hover:bg-umi/15 sm:right-5 sm:h-12 sm:w-12"
              aria-label="Next artwork"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div
            className="mx-auto w-full max-w-3xl px-6 pb-6 pt-3 text-center sm:pb-8"
            onClick={(event) => event.stopPropagation()}
          >
            <span className="inline-flex rounded-full border border-umi/25 bg-umi/10 px-3 py-1 text-[8px] font-semibold uppercase tracking-[0.2em] text-umi-200">
              {item.category}
            </span>
            <h3 className="mt-3 font-display text-2xl text-cream sm:text-3xl">{item.title}</h3>
            <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-cream/50">
              {item.caption}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

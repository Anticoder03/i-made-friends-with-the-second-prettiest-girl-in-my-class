import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, X } from 'lucide-react'
import { chapterLabel } from '../../lib/chapters'

export default function EndOfChapter({ chapter, nextChapter, onNext, onDismiss, fixed = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={
        fixed
          ? 'fixed bottom-24 left-1/2 z-40 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 rounded-2xl border border-line bg-card/95 p-5 shadow-soft backdrop-blur-xl'
          : 'mx-auto mt-10 w-full max-w-xl rounded-2xl border border-line bg-card p-6 shadow-card sm:p-8'
      }
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow text-sunset">End of chapter</p>
          <h2 className="mt-2 font-display text-2xl leading-tight text-midnight sm:text-3xl">
            {chapterLabel(chapter)}
          </h2>
          <p className="mt-2 max-w-sm text-xs leading-relaxed text-muted">
            {nextChapter
              ? 'The next chapter is on the shelf whenever you’re ready.'
              : 'You’ve reached the latest chapter in this reading room.'}
          </p>
        </div>
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-muted transition hover:border-midnight/25 hover:text-midnight"
            aria-label="Dismiss end of chapter panel"
          >
            <X size={14} />
          </button>
        )}
      </div>

      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        {nextChapter ? (
          onNext ? (
            <button
              type="button"
              onClick={onNext}
              className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-umi px-5 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-midnight transition hover:bg-sunset hover:text-cream"
            >
              Read next chapter
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </button>
          ) : (
            <Link
              to={`/read/${nextChapter.id}?page=1`}
              className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-umi px-5 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-midnight transition hover:bg-sunset hover:text-cream"
            >
              Read next chapter
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          )
        ) : (
          <Link
            to="/read"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-midnight px-5 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-cream transition hover:bg-umi hover:text-midnight"
          >
            <BookOpen size={14} />
            Back to the library
          </Link>
        )}
        <Link
          to="/read"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-line bg-cream-50 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-midnight transition hover:border-midnight/25"
        >
          Chapter library
        </Link>
      </div>
    </motion.div>
  )
}

import { Link } from 'react-router-dom'
import { ArrowLeft, BookOpen } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[78vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-display text-[clamp(5rem,16vw,12rem)] leading-none text-midnight/[0.08]">404</p>
      <p className="eyebrow -mt-3 text-sunset">Page not found</p>
      <h1 className="mt-5 max-w-2xl text-[clamp(2rem,4.5vw,3.8rem)] leading-[1.03] text-midnight">
        This page is somewhere between chapters.
      </h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
        The link may be old, or the page may have wandered off. The reading room is still open.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-3 text-xs font-semibold text-midnight transition hover:border-midnight/25"
        >
          <ArrowLeft size={15} />
          Back home
        </Link>
        <Link
          to="/read"
          className="inline-flex items-center gap-2 rounded-full bg-midnight px-5 py-3 text-xs font-semibold text-cream transition hover:bg-umi hover:text-midnight"
        >
          <BookOpen size={15} />
          Open the library
        </Link>
      </div>
    </div>
  )
}

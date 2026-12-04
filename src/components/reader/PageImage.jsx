import { useEffect, useState } from 'react'
import { ImageOff, LoaderCircle, RotateCcw } from 'lucide-react'
import { isSpread, pageSize, pageSrc } from '../../lib/chapters'

export default function PageImage({ chapter, page, variant = 'single', eager = false }) {
  const [status, setStatus] = useState('loading')
  const [attempt, setAttempt] = useState(0)
  const { width, height } = pageSize(chapter, page)
  const spread = isSpread(chapter, page)
  const base = pageSrc(chapter.id, page)
  const src = attempt ? `${base}?retry=${attempt}` : base

  useEffect(() => {
    setStatus('loading')
    setAttempt(0)
  }, [chapter.id, page])

  const retry = () => {
    setStatus('loading')
    setAttempt((value) => value + 1)
  }

  const placeholder = (
    <div className="absolute inset-0 grid place-items-center bg-cream-100">
      {status === 'error' ? (
        <div className="flex max-w-xs flex-col items-center px-6 text-center">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-card text-muted shadow-sm">
            <ImageOff size={20} />
          </span>
          <p className="mt-4 font-display text-lg text-midnight">This page didn’t load.</p>
          <p className="mt-1.5 text-[11px] leading-relaxed text-muted">
            Page {page} of {chapter.pages}. Check that the chapter files are still available.
          </p>
          <button
            type="button"
            onClick={retry}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-midnight px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-cream transition hover:bg-umi hover:text-midnight"
          >
            <RotateCcw size={12} />
            Try again
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center">
          <LoaderCircle size={22} className="animate-spin text-umi" />
          <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-muted/50">
            Page {page}
          </p>
        </div>
      )}
    </div>
  )

  if (variant === 'scroll') {
    return (
      <div
        className="page-shadow relative mx-auto w-full overflow-hidden rounded-sm bg-white"
        style={{
          aspectRatio: `${width} / ${height}`,
          maxWidth: spread ? '1280px' : '880px',
        }}
        aria-busy={status !== 'loaded'}
      >
        {status !== 'loaded' && placeholder}
        <img
          key={src}
          src={src}
          width={width}
          height={height}
          alt={`Page ${page} of ${chapter.pages}`}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`h-full w-full object-contain transition-opacity duration-300 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    )
  }

  return (
    <div className="relative flex items-center justify-center" aria-busy={status !== 'loaded'}>
      {status !== 'loaded' && (
        <div
          className="absolute inset-0 min-h-[50vh] w-full overflow-hidden rounded-sm"
          aria-hidden="true"
        >
          {placeholder}
        </div>
      )}
      <img
        key={src}
        src={src}
        width={width}
        height={height}
        alt={`Page ${page} of ${chapter.pages}`}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={`${spread ? 'reader-page reader-page-spread' : 'reader-page'} page-shadow rounded-sm bg-white transition-opacity duration-300 ${
          status === 'loaded' ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, BookOpen, Menu, X } from 'lucide-react'
import { navLinks } from '../data/site'
import { chapterLabel } from '../lib/chapters'
import { useActiveSection } from '../hooks/useActiveSection'
import { useReadingProgress } from '../hooks/useReadingProgress'
import { useScrollLock } from '../hooks/useScrollLock'
import Magnetic from './Magnetic'
import ScrollLink from './ScrollLink'

const sectionIds = ['story', 'characters', 'timeline', 'gallery', 'moments', 'atmosphere']
const ease = [0.22, 1, 0.36, 1]

export default function Navbar() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const closeRef = useRef(null)
  const isHome = location.pathname === '/'
  const activeSection = useActiveSection(sectionIds)
  const { lastReadChapter, lastReadPage } = useReadingProgress()
  useScrollLock(menuOpen)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (!menuOpen) return undefined
    const previous = document.activeElement
    closeRef.current?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [menuOpen])

  const solid = scrolled || !isHome
  const readHref = lastReadChapter
    ? `/read/${lastReadChapter.id}?page=${lastReadPage}`
    : '/read'

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid
            ? 'border-b border-cream/10 bg-midnight/95 py-2.5 shadow-[0_16px_50px_-30px_rgba(11,20,34,0.9)] backdrop-blur-xl'
            : 'border-b border-transparent bg-gradient-to-b from-midnight/60 to-transparent py-4'
        }`}
      >
        <div className="container-x flex items-center justify-between gap-6">
          <Link to="/" className="group flex shrink-0 items-center gap-3" aria-label="Midnight with Umi — home">
            <span className="relative grid h-10 w-10 place-items-center rounded-full border border-cream/25 bg-cream/5 text-cream transition duration-500 group-hover:border-umi/70 group-hover:bg-umi/10">
              <span className="font-display text-[13px] font-semibold tracking-[-0.04em]">MU</span>
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-umi shadow-[0_0_12px_rgba(217,143,155,0.9)]" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[17px] font-medium tracking-[-0.02em] text-cream sm:text-lg">
                Midnight with Umi
              </span>
              <span className="mt-1.5 hidden text-[7px] font-semibold uppercase tracking-widest3 text-cream/45 sm:block">
                A fan reading room
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
            {navLinks.map((link) => {
              const id = link.href.replace('#', '')
              const active = isHome && activeSection === id
              return (
                <ScrollLink
                  key={link.href}
                  href={link.href}
                  data-active={active}
                  className={`link-underline text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ${
                    active ? 'text-cream' : 'text-cream/60 hover:text-cream'
                  }`}
                >
                  {link.label}
                </ScrollLink>
              )
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <Magnetic className="hidden sm:block" strength={0.16}>
              <Link
                to={readHref}
                className="group inline-flex items-center gap-2 rounded-full bg-umi px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-midnight transition-colors duration-300 hover:bg-sunset hover:text-cream"
                title={
                  lastReadChapter
                    ? `Continue ${chapterLabel(lastReadChapter)}, page ${lastReadPage}`
                    : 'Open the chapter library'
                }
              >
                <BookOpen size={14} strokeWidth={2.2} />
                {lastReadChapter ? 'Continue' : 'Read'}
                <ArrowUpRight
                  size={13}
                  strokeWidth={2.2}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </Magnetic>

            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 text-cream transition hover:border-umi/60 hover:bg-umi/10 lg:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Menu size={19} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] overflow-y-auto bg-midnight text-cream"
          >
            <div className="grain-overlay" />
            <div className="pointer-events-none absolute -right-24 top-1/4 h-80 w-80 rounded-full bg-umi/10 blur-3xl" />
            <div className="relative mx-auto flex min-h-[100svh] w-full max-w-3xl flex-col px-6 pb-10 pt-5 sm:px-10">
              <div className="flex items-center justify-between">
                <span className="font-display text-lg">Midnight with Umi</span>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream transition hover:border-umi/60 hover:bg-umi/10"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              <motion.nav
                className="mt-14 flex flex-col gap-1"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
                }}
                aria-label="Mobile navigation"
              >
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    variants={{
                      hidden: { opacity: 0, y: 24 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
                    }}
                  >
                    <ScrollLink
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-baseline gap-4 border-b border-cream/10 py-4"
                    >
                      <span className="font-display text-xs italic text-umi/70">
                        0{index + 1}
                      </span>
                      <span className="font-display text-[clamp(2rem,8vw,3.4rem)] leading-none transition-colors group-hover:text-umi-300">
                        {link.label}
                      </span>
                    </ScrollLink>
                  </motion.div>
                ))}
              </motion.nav>

              <motion.div
                className="mt-auto pt-12"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.6, ease }}
              >
                <Link
                  to={readHref}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between gap-6 rounded-2xl border border-cream/15 bg-cream/[0.06] p-5 transition hover:border-umi/40 hover:bg-umi/10"
                >
                  <span>
                    <span className="eyebrow text-umi-300">
                      {lastReadChapter ? 'Pick up where you left off' : 'The reading room'}
                    </span>
                    <span className="mt-2 block font-display text-2xl">
                      {lastReadChapter
                        ? `${chapterLabel(lastReadChapter)} · page ${lastReadPage}`
                        : 'Read all 75 chapters'}
                    </span>
                  </span>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-umi text-midnight">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
                <p className="mt-5 text-[10px] uppercase tracking-[0.22em] text-cream/35">
                  An unofficial fan project
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

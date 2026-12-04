import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Navbar from './Navbar'
import Footer from './Footer'

export default function SiteLayout() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  const isHome = location.pathname === '/'

  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0)
  }, [location.pathname])

  useEffect(() => {
    if (!location.hash) return undefined
    const id = location.hash.replace('#', '')
    let attempts = 0
    let timer = 0
    const scroll = () => {
      const element = document.getElementById(id)
      if (element) {
        element.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
        return
      }
      if (attempts < 10) {
        attempts += 1
        timer = window.setTimeout(scroll, 100)
      }
    }
    timer = window.setTimeout(scroll, 80)
    return () => window.clearTimeout(timer)
  }, [location.hash, location.pathname, reduceMotion])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-umi focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-midnight"
      >
        Skip to content
      </a>
      <Navbar />
      <motion.main
        id="main"
        key={location.pathname}
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="min-h-screen overflow-x-hidden"
      >
        <Outlet />
      </motion.main>
      <Footer compact={!isHome} />
    </>
  )
}

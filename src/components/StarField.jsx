import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

export default function StarField({ className = '', density = 0.00008 }) {
  const canvasRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const context = canvas.getContext('2d')
    if (!context) return undefined

    let width = 0
    let height = 0
    let dpr = 1
    let frame = 0
    let stars = []
    let dust = []
    let shooting = null
    let nextShooting = 2.5
    let last = 0
    let elapsed = 0

    const build = () => {
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.min(130, Math.max(36, Math.round(width * height * density)))
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.25 + 0.25,
        base: Math.random() * 0.35 + 0.16,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.55 + 0.25,
        pink: Math.random() > 0.82,
      }))
      dust = Array.from({ length: 14 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.7,
        vx: (Math.random() - 0.5) * 0.05,
        vy: -Math.random() * 0.07 - 0.02,
        alpha: Math.random() * 0.2 + 0.05,
      }))
    }

    const drawStar = (star, alpha) => {
      context.beginPath()
      context.arc(star.x, star.y, star.r, 0, Math.PI * 2)
      context.fillStyle = star.pink
        ? `rgba(217, 143, 155, ${alpha})`
        : `rgba(245, 235, 221, ${alpha})`
      context.fill()
    }

    const render = (now) => {
      const delta = Math.min(0.05, (now - last) / 1000 || 0)
      last = now
      elapsed += delta
      context.clearRect(0, 0, width, height)

      for (const star of stars) {
        const twinkle = 0.55 + 0.45 * Math.sin(elapsed * star.speed + star.phase)
        drawStar(star, star.base * twinkle)
      }

      for (const mote of dust) {
        mote.x += mote.vx
        mote.y += mote.vy
        if (mote.y < -10) mote.y = height + 10
        if (mote.x < -10) mote.x = width + 10
        if (mote.x > width + 10) mote.x = -10
        context.beginPath()
        context.arc(mote.x, mote.y, mote.r, 0, Math.PI * 2)
        context.fillStyle = `rgba(169, 185, 203, ${mote.alpha})`
        context.fill()
      }

      if (!reduceMotion) {
        if (!shooting && elapsed > nextShooting) {
          shooting = {
            x: width * (0.45 + Math.random() * 0.45),
            y: height * (0.1 + Math.random() * 0.3),
            vx: -(220 + Math.random() * 120),
            vy: 90 + Math.random() * 70,
            life: 0,
            maxLife: 0.9,
          }
          nextShooting = elapsed + 7 + Math.random() * 9
        }
        if (shooting) {
          shooting.life += delta
          shooting.x += shooting.vx * delta
          shooting.y += shooting.vy * delta
          const alpha = Math.max(0, 1 - shooting.life / shooting.maxLife) * 0.7
          const gradient = context.createLinearGradient(
            shooting.x,
            shooting.y,
            shooting.x - shooting.vx * 0.12,
            shooting.y - shooting.vy * 0.12,
          )
          gradient.addColorStop(0, `rgba(245, 235, 221, ${alpha})`)
          gradient.addColorStop(1, 'rgba(245, 235, 221, 0)')
          context.strokeStyle = gradient
          context.lineWidth = 1.1
          context.beginPath()
          context.moveTo(shooting.x, shooting.y)
          context.lineTo(shooting.x - shooting.vx * 0.12, shooting.y - shooting.vy * 0.12)
          context.stroke()
          if (shooting.life > shooting.maxLife) shooting = null
        }
      }

      frame = window.requestAnimationFrame(render)
    }

    build()
    if (reduceMotion) {
      context.clearRect(0, 0, width, height)
      for (const star of stars) drawStar(star, star.base)
    } else {
      frame = window.requestAnimationFrame(render)
    }

    const onResize = () => build()
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      window.cancelAnimationFrame(frame)
    }
  }, [density, reduceMotion])

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none ${className}`} />
}

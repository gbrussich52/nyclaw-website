'use client'

import { useEffect, useRef } from 'react'

export default function HeroBackdropParallax() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(pointer: fine)').matches
    if (reduce) return

    let tx = 0
    let ty = 0
    let cx = 0
    let cy = 0
    let raf = 0

    const onScroll = () => {
      const shift = Math.min((window.scrollY || 0) * 0.18, 140)
      el.style.setProperty('--ny-sy', `${shift.toFixed(1)}px`)
    }

    const tick = () => {
      cx += (tx - cx) * 0.07
      cy += (ty - cy) * 0.07
      el.style.setProperty('--ny-px', `${(cx * 12).toFixed(2)}px`)
      el.style.setProperty('--ny-py', `${(cy * 8).toFixed(2)}px`)
      if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) {
        raf = requestAnimationFrame(tick)
      } else {
        raf = 0
      }
    }

    const onPointer = (e: PointerEvent) => {
      if (!fine) return
      tx = (e.clientX / window.innerWidth - 0.5) * 2
      ty = (e.clientY / window.innerHeight - 0.5) * 2
      if (!raf) raf = requestAnimationFrame(tick)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onPointer, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onPointer)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="ny-hero-photo pointer-events-none absolute -inset-[6%] -z-20"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized 40KB WebP backdrop */}
      <img
        src="/images/dusk-overlook.webp"
        alt=""
        width={1344}
        height={756}
        fetchPriority="high"
        className="h-full w-full object-cover object-[72%_center] opacity-45"
      />
    </div>
  )
}

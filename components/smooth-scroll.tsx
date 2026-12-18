"use client"

import Lenis from "lenis"
import { MotionConfig } from "motion/react"
import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -88 } })
    lenisRef.current = lenis
    if (process.env.NODE_ENV !== "production") Object.assign(window, { __lenis: lenis })
    let raf = requestAnimationFrame(function loop(t) {
      lenis.raf(t)
      raf = requestAnimationFrame(loop)
    })
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true })
  }, [pathname])

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

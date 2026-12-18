"use client"

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

import { currentCity, nav, pad2 } from "@/lib/data"

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 24)
    setHidden(y > 400 && y > prev && !open)
  })

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5"
      animate={{ y: hidden ? -110 : 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full py-2 pl-5 pr-2 transition-all duration-500 ${
          scrolled || open ? "glass-strong shadow-[0_20px_50px_-25px_rgba(0,0,0,0.8)]" : "border border-transparent"
        }`}
      >
        <Link href="/" className="group flex items-center gap-2" aria-label="Marlowby home">
          <span className="font-display text-2xl font-semibold tracking-tight" style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1' }}>
            Marlowby
          </span>
          <span className="size-2 rounded-full bg-coral transition-transform duration-500 group-hover:scale-150" />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => {
              const active = pathname.startsWith(n.href)
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      active ? "text-navy" : "text-cream/80 hover:text-cream"
                    }`}
                  >
                    {active && (
                      <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-cream" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />
                    )}
                    <span className="relative">{n.label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <span className="pixel hidden text-[10px] text-cream-dim lg:inline">
            BOX {pad2(currentCity.box)} · {currentCity.name.toUpperCase()}
          </span>
          <Link href="/signup" className="btn btn-coral hidden !py-3 sm:inline-flex">
            Start my box
          </Link>
          <button
            type="button"
            className="relative grid size-11 place-items-center rounded-full bg-cream/10 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {/* icon swap: burger ↔ close */}
            <span className="relative block h-3.5 w-5">
              <motion.span className="absolute left-0 h-0.5 w-5 rounded bg-cream" animate={open ? { top: 6, rotate: 45 } : { top: 0, rotate: 0 }} />
              <motion.span className="absolute left-0 top-1.5 h-0.5 w-5 rounded bg-cream" animate={{ opacity: open ? 0 : 1, scaleX: open ? 0 : 1 }} />
              <motion.span className="absolute left-0 h-0.5 w-5 rounded bg-cream" animate={open ? { top: 6, rotate: -45 } : { top: 12, rotate: 0 }} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            className="glass-strong mx-auto mt-2 max-w-7xl overflow-hidden rounded-3xl md:hidden"
            initial={{ opacity: 0, y: -12, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -12, height: 0 }}
          >
            <ul className="grid gap-1 p-3">
              {nav.map((n, i) => (
                <motion.li key={n.href} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                  <Link href={n.href} className="flex items-center justify-between rounded-2xl px-4 py-3 font-display text-2xl hover:bg-cream/5">
                    {n.label}
                    <span className="pixel text-xs text-coral">0{i + 1}</span>
                  </Link>
                </motion.li>
              ))}
              <li className="p-1 pt-2">
                <Link href="/signup" className="btn btn-coral w-full justify-center">
                  Start my box
                </Link>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

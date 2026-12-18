"use client"

import {
  animate,
  motion,
  useAnimationControls,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react"
import { useEffect, useRef, useState } from "react"

/* ======================================================================
   3D TILT — tilts back as it scrolls in, then follows the pointer.
   Drives --mx/--my/--hx/--hy for the holographic foil layer.
   ====================================================================== */
export function Tilt({
  children,
  className,
  intensity = 9,
  holo = false,
  holoStrength = 0.32,
  from = 28,
}: {
  children: React.ReactNode
  className?: string
  intensity?: number
  holo?: boolean
  holoStrength?: number
  from?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 0.6"] })
  const sRot = useTransform(scrollYProgress, [0, 1], [from, 0])
  const sY = useTransform(scrollYProgress, [0, 1], [70, 0])
  const sOp = useTransform(scrollYProgress, [0, 0.4], [0, 1])
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const spx = useSpring(px, { stiffness: 160, damping: 18 })
  const spy = useSpring(py, { stiffness: 160, damping: 18 })
  const rotateX = useTransform([sRot, spy] as MotionValue<number>[], ([s, y]: number[]) => s - y * intensity * 2)
  const rotateY = useTransform(spx, (x) => x * intensity * 2)
  const mx = useTransform(spx, (x) => `${(x + 0.5) * 100}%`)
  const my = useTransform(spy, (y) => `${(y + 0.5) * 100}%`)
  const hx = useTransform([spx, scrollYProgress] as MotionValue<number>[], ([x, s]: number[]) => `${50 + x * 70 + (1 - s) * 60}%`)
  const hy = useTransform([spy, scrollYProgress] as MotionValue<number>[], ([y, s]: number[]) => `${50 + y * 70 + (1 - s) * 40}%`)

  return (
    <div className={className} style={{ perspective: 1100 }}>
      <motion.div
        ref={ref}
        className={`relative h-full ${holo ? "holo" : ""}`}
        style={{
          rotateX,
          rotateY,
          y: sY,
          opacity: sOp,
          transformStyle: "preserve-3d",
          ["--mx" as string]: mx,
          ["--my" as string]: my,
          ["--hx" as string]: hx,
          ["--hy" as string]: hy,
          ["--holo" as string]: holoStrength,
        }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return
          const b = e.currentTarget.getBoundingClientRect()
          px.set((e.clientX - b.left) / b.width - 0.5)
          py.set((e.clientY - b.top) / b.height - 0.5)
        }}
        onPointerLeave={() => {
          px.set(0)
          py.set(0)
        }}
      >
        {children}
        {holo && <span className="holo-layer" aria-hidden />}
      </motion.div>
    </div>
  )
}

/* ======================================================================
   NUMBER POP IN — springs up from small + blurred and counts to value.
   ====================================================================== */
export function NumberPop({
  value,
  prefix = "",
  suffix = "",
  pad = 0,
  className,
  duration = 1.2,
  delay = 0,
}: {
  value: number
  prefix?: string
  suffix?: string
  pad?: number
  className?: string
  duration?: number
  delay?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setN(Math.round(v)),
    })
    return () => c.stop()
  }, [inView, value, duration, delay])
  return (
    <motion.span
      ref={ref}
      className={`inline-block tabular-nums ${className ?? ""}`}
      initial={{ scale: 0.3, opacity: 0, y: 30, filter: "blur(10px)" }}
      animate={inView ? { scale: [0.3, 1.18, 0.96, 1], opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
      transition={{ duration: 0.9, delay, times: [0, 0.55, 0.8, 1], ease: "easeOut" }}
      aria-label={`${prefix}${value}${suffix}`}
    >
      <span aria-hidden>
        {prefix}
        {String(n).padStart(pad, "0")}
        {suffix}
      </span>
    </motion.span>
  )
}

/* ======================================================================
   ZERO GRAVITY — objects drift weightless at their own scroll speed,
   while bobbing and turning slowly.
   ====================================================================== */
export type Floater = {
  node: React.ReactNode
  x: string
  y: string
  speed?: number
  spin?: number
  dur?: number
  delay?: number
  className?: string
}

export function ZeroGravity({ items, className }: { items: Floater[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  return (
    <div ref={ref} className={`pointer-events-none absolute inset-0 ${className ?? ""}`} aria-hidden>
      {items.map((it, i) => (
        <FloatItem key={i} item={it} i={i} progress={scrollYProgress} />
      ))}
    </div>
  )
}

function FloatItem({ item, i, progress }: { item: Floater; i: number; progress: MotionValue<number> }) {
  const s = item.speed ?? 1
  const y = useTransform(progress, [0, 1], [180 * s, -180 * s])
  const x = useTransform(progress, [0, 1], [i % 2 ? -30 * s : 30 * s, i % 2 ? 30 * s : -30 * s])
  const rotate = useTransform(progress, [0, 1], [-(item.spin ?? 20), item.spin ?? 20])
  return (
    <motion.div className={`absolute ${item.className ?? ""}`} style={{ left: item.x, top: item.y, y, x, rotate }}>
      <div
        className="zg-bob"
        style={{
          ["--dur" as string]: `${item.dur ?? 8 + (i % 4) * 1.7}s`,
          ["--delay" as string]: `${item.delay ?? -i * 1.3}s`,
          ["--dx" as string]: `${i % 2 ? -10 : 10}px`,
          ["--dr" as string]: `${i % 3 ? 6 : -7}deg`,
        }}
      >
        {item.node}
      </div>
    </motion.div>
  )
}

/* ======================================================================
   ORGANIC SHIMMER — wandering glints clipped to the text; runs in view.
   ====================================================================== */
export function Shimmer({
  children,
  className,
  tone = "cream",
}: {
  children: React.ReactNode
  className?: string
  tone?: "cream" | "navy" | "coral"
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { margin: "0px 0px -5% 0px" })
  const t = tone === "navy" ? "shimmer-navy" : tone === "coral" ? "shimmer-coral" : ""
  return (
    <span ref={ref} className={`shimmer ${t} ${inView ? "is-on" : ""} ${className ?? ""}`}>
      {children}
    </span>
  )
}

/* ======================================================================
   SCRAMBLE — terminal-style decode when the text enters view.
   ====================================================================== */
const GLYPHS = "!<>-_\\/[]{}—=+*^?#01ABCDEF"
export function Scramble({ text, className, speed = 28 }: { text: string; className?: string; speed?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [out, setOut] = useState(text)
  useEffect(() => {
    if (!inView) return
    let frame = 0
    const total = text.length + 12
    const id = setInterval(() => {
      frame++
      setOut(
        text
          .split("")
          .map((ch, i) => (ch === " " ? " " : i < frame - 10 ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(""),
      )
      if (frame >= total) {
        clearInterval(id)
        setOut(text)
      }
    }, speed)
    return () => clearInterval(id)
  }, [inView, text, speed])
  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden>{out}</span>
    </span>
  )
}

/* ======================================================================
   ERROR STATE SHAKE — returns controls + a shake() trigger.
   ====================================================================== */
export function useShake() {
  const controls = useAnimationControls()
  const shake = () =>
    controls.start({
      x: [0, -14, 12, -9, 7, -4, 2, 0],
      rotate: [0, -0.6, 0.6, -0.4, 0.3, 0, 0, 0],
      transition: { duration: 0.55, ease: "easeOut" },
    })
  return { controls, shake }
}

/** Shakes once when it scrolls into view (for error/404 states). */
export function ShakeOnView({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  const { controls, shake } = useShake()
  useEffect(() => {
    if (!inView) return
    const t = setTimeout(shake, 500)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView])
  return (
    <motion.div ref={ref} animate={controls} className={className}>
      {children}
    </motion.div>
  )
}

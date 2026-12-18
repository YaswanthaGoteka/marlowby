"use client"

import { useMotionValueEvent, useScroll } from "motion/react"
import { useMemo, useRef, useState } from "react"

import { cities } from "@/lib/data"
import { rng } from "@/lib/rng"

const COLS = 96
const ROWS = 24
const LON: [number, number] = [-125, -66.5]
const LAT: [number, number] = [49.5, 24.5]

/* Rough outline of the contiguous U.S. (lon, lat) */
const US: [number, number][] = [
  [-124.7, 48.4], [-123, 49], [-95, 49], [-89.5, 48], [-84.6, 46.5], [-82.5, 45.3], [-82.4, 43], [-79, 43.3],
  [-76.2, 44.2], [-75, 45], [-71.5, 45], [-69.2, 47.4], [-67, 45], [-70, 43.6], [-70.5, 41.7], [-74, 40.6],
  [-75.5, 38.6], [-76, 37], [-75.6, 35.2], [-77.9, 33.9], [-80.9, 32], [-81.4, 30.7], [-80.1, 27], [-80.4, 25.2],
  [-81.8, 26.1], [-82.7, 28], [-83.6, 29.9], [-85.3, 29.7], [-88, 30.4], [-89.6, 30.2], [-89.4, 29], [-91, 29.3],
  [-94, 29.6], [-97.2, 27.8], [-97.4, 26], [-99.2, 26.8], [-101.4, 29.8], [-103.2, 29], [-104.7, 30.3],
  [-106.5, 31.8], [-108.2, 31.3], [-111, 31.3], [-114.8, 32.5], [-117.1, 32.5], [-118.5, 34], [-120.6, 34.6],
  [-122.5, 37.5], [-124.2, 40.3], [-124.4, 43], [-124, 46.3],
]

function inside(x: number, y: number) {
  let hit = false
  for (let i = 0, j = US.length - 1; i < US.length; j = i++) {
    const [xi, yi] = US[i]
    const [xj, yj] = US[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit
  }
  return hit
}

const toCell = ([lon, lat]: [number, number]): [number, number] => [
  Math.round(((lon - LON[0]) / (LON[1] - LON[0])) * (COLS - 1)),
  Math.round(((lat - LAT[0]) / (LAT[1] - LAT[0])) * (ROWS - 1)),
]

type Kind = "sea" | "land" | "route" | "city" | "label" | "now"

function build() {
  const rnd = rng(42)
  const glyphs = " ..·:·:;"
  const grid: { ch: string; k: Kind }[][] = []
  for (let y = 0; y < ROWS; y++) {
    const row: { ch: string; k: Kind }[] = []
    for (let x = 0; x < COLS; x++) {
      const lon = LON[0] + ((x + 0.5) / COLS) * (LON[1] - LON[0])
      const lat = LAT[0] + ((y + 0.5) / ROWS) * (LAT[1] - LAT[0])
      if (inside(lon, lat)) {
        const n = (Math.sin(x * 0.35) + Math.cos(y * 0.6 + x * 0.1) + rnd() * 1.6) / 3.6 + 0.5
        row.push({ ch: glyphs[Math.min(glyphs.length - 1, Math.max(1, Math.floor(n * glyphs.length)))], k: "land" })
      } else {
        row.push({ ch: (x + y * 3) % 11 === 0 ? "~" : " ", k: "sea" })
      }
    }
    grid.push(row)
  }
  // route: walk each leg with a gentle arc
  const pts = cities.map((c) => toCell(c.geo))
  const route: [number, number][] = []
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i]
    const [x2, y2] = pts[i + 1]
    const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1)) * 3
    for (let s = 0; s <= steps; s++) {
      const t = s / steps
      const arc = Math.sin(Math.PI * t) * (i === 1 ? 2.5 : -2.5)
      const cx = Math.round(x1 + (x2 - x1) * t)
      const cy = Math.round(y1 + (y2 - y1) * t - arc)
      const last = route[route.length - 1]
      if (!last || last[0] !== cx || last[1] !== cy) route.push([cx, cy])
    }
  }
  return { grid, route, pts }
}

/** ASCII map of the route. The van draws the path as you scroll. */
export function AsciiRoute({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const data = useMemo(build, [])
  const [shown, setShown] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.35"] })
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const n = Math.round(Math.min(1, Math.max(0, v)) * data.route.length)
    if (n !== shown) setShown(n)
  })

  const rows = useMemo(() => {
    const g = data.grid.map((row) => row.map((c) => ({ ...c })))
    data.route.slice(0, shown).forEach(([x, y], i) => {
      if (g[y]?.[x]) g[y][x] = { ch: i === shown - 1 ? "▶" : i % 2 ? "-" : "•", k: i === shown - 1 ? "now" : "route" }
    })
    data.pts.forEach(([x, y], i) => {
      const c = cities[i]
      const reached = data.route.findIndex(([rx, ry]) => rx === x && ry === y) < shown || i === 0
      g[y][x] = { ch: reached ? "◉" : "○", k: "city" }
      const label = ` ${c.name.toUpperCase()} ${String(c.box).padStart(2, "0")}${c.status === "This month" ? " ◀ NOW" : ""}`
      const ly = i === 2 ? y - 1 : y
      for (let j = 0; j < label.length && x + 1 + j < COLS; j++) {
        g[ly][x + 1 + j] = { ch: label[j], k: c.status === "This month" ? "now" : "label" }
      }
    })
    return g
  }, [data, shown])

  const color: Record<Kind, string> = {
    sea: "text-cream/20",
    land: "text-cream/30",
    route: "text-coral font-semibold",
    now: "text-coral font-semibold",
    city: "text-cream",
    label: "text-cream",
  }

  return (
    <div ref={ref} className={className} style={{ containerType: "inline-size" }}>
      <div
        className="ascii select-none overflow-hidden text-[calc(100cqw/58.5)]"
        role="img"
        aria-label="ASCII map of the United States showing the Marlowby route: Portland, Austin (this month), Chicago, then Savannah."
      >
        {rows.map((row, y) => {
          const spans: { k: Kind; s: string }[] = []
          row.forEach((c) => {
            const last = spans[spans.length - 1]
            if (last && last.k === c.k) last.s += c.ch
            else spans.push({ k: c.k, s: c.ch })
          })
          return (
            <div key={y}>
              {spans.map((sp, i) => (
                <span key={i} className={color[sp.k]}>
                  {sp.s}
                </span>
              ))}
            </div>
          )
        })}
      </div>
    </div>
  )
}

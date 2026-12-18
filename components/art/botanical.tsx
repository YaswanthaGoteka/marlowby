"use client"

import { useInView } from "motion/react"
import { useRef } from "react"

import type { PlantKind } from "@/lib/data"
import { plant } from "@/lib/botany"

const tone = {
  navy: "rgba(20,33,61,0.13)",
  coral: "rgba(255,107,91,0.38)",
  paper: "rgba(255,252,246,0.9)",
}

/** Bare engraving (no frame). Draws itself in when scrolled into view. */
export function Botanical({
  kind,
  className,
  stroke = "var(--navy)",
  washes = true,
  delay = 0,
}: {
  kind: PlantKind
  className?: string
  stroke?: string
  washes?: boolean
  delay?: number
}) {
  const ref = useRef<SVGSVGElement>(null)
  const seen = useInView(ref, { once: true, margin: "0px 0px -15% 0px" })
  const p = plant(kind)
  return (
    <svg
      ref={ref}
      viewBox="40 40 360 600"
      className={`draw ${seen ? "is-drawn" : ""} ${className ?? ""}`}
      aria-hidden
      fill="none"
    >
      {washes &&
        p.wash.map((w, i) => (
          <path key={`w${i}`} d={w.d} fill={tone[w.tone]} data-wash style={{ ["--d" as string]: `${delay + 1.2 + i * 0.2}s` }} />
        ))}
      {p.line.map((d, i) => (
        <path
          key={`l${i}`}
          d={d}
          pathLength={1}
          data-draw
          stroke={stroke}
          strokeWidth={i === 0 ? 1.6 : 0.85}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ ["--d" as string]: `${delay + i * 0.35}s` }}
        />
      ))}
      {p.dots.map(([x, y], i) => (
        <circle key={`d${i}`} cx={x} cy={y} r={1.3} fill={stroke} data-wash style={{ ["--d" as string]: `${delay + 1.6}s` }} />
      ))}
    </svg>
  )
}

/** Framed museum-style plate: engraving on cream paper + holographic foil stamp. */
export function BotanicalPlate({
  kind,
  plate,
  latin,
  common,
  city,
  className,
  delay = 0,
}: {
  kind: PlantKind
  plate: string
  latin: string
  common: string
  city: string
  className?: string
  delay?: number
}) {
  return (
    <figure className={`paper relative overflow-hidden rounded-[6px] p-3 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)] ${className ?? ""}`}>
      <div className="relative h-full rounded-[3px] border border-navy/70 p-1">
        <div className="relative flex h-full flex-col rounded-[2px] border border-navy/25 px-4 pb-4 pt-3">
          <div className="flex items-baseline justify-between font-mono text-[10px] tracking-[0.2em] text-navy/70 uppercase">
            <span>Plate {plate}</span>
            <span>Marlowby Flora</span>
          </div>
          <Botanical kind={kind} className="mx-auto mt-1 w-full flex-1" delay={delay} />
          <figcaption className="mt-2 border-t border-navy/25 pt-3 text-center">
            <p className="font-display text-lg italic leading-tight" style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1' }}>
              {latin}
            </p>
            <p className="mt-1 font-mono text-[10px] tracking-[0.22em] text-navy/70 uppercase">
              {common} · {city}
            </p>
          </figcaption>
          {/* foil stamp */}
          <div className="foil absolute right-3 top-8 grid size-14 rotate-12 place-items-center rounded-full shadow-md ring-1 ring-navy/20">
            <div className="grid size-11 place-items-center rounded-full border border-dashed border-navy/50 text-center font-mono text-[8px] font-semibold leading-tight tracking-widest text-navy">
              BOX
              <br />
              {plate}
            </div>
          </div>
        </div>
      </div>
    </figure>
  )
}

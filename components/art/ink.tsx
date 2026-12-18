"use client"

import { motion, useScroll, useTransform } from "motion/react"
import { useId, useMemo, useRef } from "react"

import { cleanId, r, rng } from "@/lib/rng"

/** Midpoint-displacement ridge line for a sumi-e mountain range. */
function ridge(seed: number, baseY: number, amp: number, peaks: [number, number, number][]) {
  const rnd = rng(seed)
  let pts: [number, number][] = [
    [-40, baseY + (rnd() - 0.5) * amp],
    [1640, baseY + (rnd() - 0.5) * amp],
  ]
  let disp = amp
  for (let lvl = 0; lvl < 8; lvl++) {
    const next: [number, number][] = []
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i]
      const [x2, y2] = pts[i + 1]
      next.push(pts[i], [(x1 + x2) / 2, (y1 + y2) / 2 + (rnd() - 0.5) * disp])
    }
    next.push(pts[pts.length - 1])
    pts = next
    disp *= 0.55
  }
  pts = pts.map(([x, y]) => {
    let lift = 0
    for (const [px, h, w] of peaks) lift += h * Math.exp(-((x - px) ** 2) / (2 * w * w))
    return [x, y - lift]
  })
  const top = pts.map(([x, y], i) => `${i ? "L" : "M"}${r(x)},${r(y)}`).join("")
  // cun texture strokes: short dry-brush marks falling from the ridge
  let tex = ""
  for (let i = 2; i < pts.length - 2; i += 3) {
    const [x, y] = pts[i]
    const slope = pts[i + 1][1] - pts[i - 1][1]
    if (rnd() > 0.55) continue
    const len = 18 + rnd() * 60
    const dx = slope * 2.2 + (rnd() - 0.5) * 14
    tex += `M${r(x)},${r(y + 3)}q${r(dx * 0.3)},${r(len * 0.5)} ${r(dx)},${r(len)}`
  }
  return { top, tex, fill: `${top}L1640,1000L-40,1000Z` }
}

/**
 * Japanese ink painting, inverted: cream ink on indigo paper.
 * Ranges recede into mist, a coral sun, an ensō that is brushed on as you scroll.
 */
export function InkLandscape({ className, enso = true, sun = true }: { className?: string; enso?: boolean; sun?: boolean }) {
  const uid = cleanId(useId())
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const ensoLen = useTransform(scrollYProgress, [0.15, 0.55], [0, 0.94])
  const far = useTransform(scrollYProgress, [0, 1], [30, -30])
  const mid = useTransform(scrollYProgress, [0, 1], [60, -40])
  const near = useTransform(scrollYProgress, [0, 1], [110, -60])
  const sunY = useTransform(scrollYProgress, [0, 1], [80, -120])

  const ranges = useMemo(
    () => [
      ridge(3, 470, 90, [[1180, 220, 120], [1340, 150, 90], [420, 90, 160]]),
      ridge(9, 590, 70, [[300, 170, 110], [760, 110, 140], [1500, 80, 90]]),
      ridge(21, 700, 60, [[980, 140, 150], [180, 60, 120]]),
      ridge(33, 810, 40, [[560, 70, 220], [1400, 90, 160]]),
    ],
    [],
  )

  return (
    <div ref={ref} className={className} aria-hidden>
    <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" className="size-full">
      <defs>
        <filter id={`${uid}-edge`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="3" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="10" />
        </filter>
        <filter id={`${uid}-brush`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035 0.22" numOctaves="2" seed="8" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="5" result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="1" seed="2" result="g" />
          <feColorMatrix in="g" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.5 1.45" result="holes" />
          <feComposite in="d" in2="holes" operator="in" />
        </filter>
        <filter id={`${uid}-sun`} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="1" />
          <feDisplacementMap in="SourceGraphic" scale="5" result="d" />
          <feGaussianBlur in="d" stdDeviation="0.8" />
        </filter>
        <filter id={`${uid}-mist`}>
          <feGaussianBlur stdDeviation="30" />
        </filter>
        {[0.5, 0.38, 0.3, 0.24].map((o, i) => (
          <linearGradient key={i} id={`${uid}-wash${i}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f4ede0" stopOpacity={o} />
            <stop offset="0.1" stopColor="#f4ede0" stopOpacity={o * 0.45} />
            <stop offset="0.32" stopColor="#f4ede0" stopOpacity={o * 0.1} />
            <stop offset="0.55" stopColor="#f4ede0" stopOpacity="0" />
          </linearGradient>
        ))}
      </defs>

      {sun && (
        <motion.g style={{ y: sunY }}>
          <circle cx="1180" cy="250" r="78" fill="#ff6b5b" opacity="0.95" filter={`url(#${uid}-sun)`} />
        </motion.g>
      )}

      {enso && (
        <g transform="translate(330 300)">
          <motion.path
            d="M0,-150 C95,-150 158,-80 152,10 C146,98 70,156 -8,152 C-96,148 -156,78 -150,-8 C-145,-82 -88,-136 -22,-146"
            fill="none"
            stroke="#f4ede0"
            strokeWidth="26"
            strokeLinecap="round"
            filter={`url(#${uid}-brush)`}
            opacity="0.85"
            style={{ pathLength: ensoLen }}
          />
        </g>
      )}

      {ranges.map((rg, i) => (
        <motion.g key={i} style={{ y: [far, mid, near, near][i] }}>
          <path d={rg.fill} fill={`url(#${uid}-wash${i})`} filter={`url(#${uid}-edge)`} />
          <path
            d={rg.top}
            fill="none"
            stroke="#f4ede0"
            strokeOpacity={0.7 - i * 0.12}
            strokeWidth={3.2 - i * 0.5}
            filter={`url(#${uid}-brush)`}
          />
          <path
            d={rg.tex}
            fill="none"
            stroke="#f4ede0"
            strokeOpacity={0.22 - i * 0.04}
            strokeWidth={1.6 - i * 0.2}
            strokeLinecap="round"
          />
          {/* mist band between ranges */}
          <ellipse cx={800} cy={[620, 720, 820, 920][i]} rx={900} ry={50} fill="#14213d" opacity="0.85" filter={`url(#${uid}-mist)`} />
        </motion.g>
      ))}

      {/* birds */}
      <g fill="none" stroke="#f4ede0" strokeWidth="2.2" strokeLinecap="round" opacity="0.75">
        <path d="M940,210 q10,-9 20,0 q10,-9 20,0" />
        <path d="M995,178 q7,-6 14,0 q7,-6 14,0" />
        <path d="M1030,226 q6,-5 12,0 q6,-5 12,0" />
      </g>
      {/* little boat on the near water */}
      <g transform="translate(1250 905)" opacity="0.8">
        <path d="M-40,0 Q0,14 44,0 Z" fill="#f4ede0" />
        <path d="M2,-2 L2,-36 M2,-34 L22,-8" stroke="#f4ede0" strokeWidth="2" fill="none" />
      </g>
    </svg>
    </div>
  )
}

/** Hanko seal stamp in coral. */
export function Seal({ className, label = "旅" }: { className?: string; label?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden>
      <rect x="4" y="4" width="72" height="72" rx="8" fill="#ff6b5b" />
      <rect x="10" y="10" width="60" height="60" rx="4" fill="none" stroke="#14213d" strokeOpacity=".35" strokeWidth="2" />
      <text
        x="40"
        y="52"
        textAnchor="middle"
        fontSize="38"
        fill="#14213d"
        style={{ fontFamily: '"Hiragino Mincho ProN","Yu Mincho","Noto Serif JP",serif' }}
      >
        {label}
      </text>
    </svg>
  )
}

/** A single expressive brush stroke, used as a divider/underline. */
export function BrushStroke({ className }: { className?: string }) {
  const uid = cleanId(useId())
  return (
    <svg viewBox="0 0 400 40" className={className} aria-hidden preserveAspectRatio="none">
      <defs>
        <filter id={`${uid}-b`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.8 0.06" numOctaves="2" seed="5" />
          <feDisplacementMap in="SourceGraphic" scale="10" />
        </filter>
      </defs>
      <path d="M8,26 C90,10 200,14 392,18" stroke="currentColor" strokeWidth="9" strokeLinecap="round" fill="none" filter={`url(#${uid}-b)`} />
    </svg>
  )
}

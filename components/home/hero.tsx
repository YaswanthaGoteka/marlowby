"use client"

import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react"
import Link from "next/link"
import { useRef, useState } from "react"

import { Pixel, type SpriteName } from "@/components/art/pixel"
import { Shimmer } from "@/components/fx/effects"
import { ease } from "@/components/fx/reveal"
import { currentCity, pad2 } from "@/lib/data"

const contents: { icon: SpriteName; maker: string; what: string }[] = [
  { icon: "coffee", maker: "Sample Roastery", what: "Coffee, 12 oz" },
  { icon: "candle", maker: "Example Candle Co.", what: "Soy candle" },
  { icon: "postcard", maker: "Placeholder Print", what: "Postcard set" },
  { icon: "pepper", maker: "Sample Pepper Co.", what: "Hot sauce" },
  { icon: "map", maker: "Marlowby", what: "City guide card" },
  { icon: "cassette", maker: "Local DJ", what: "Austin playlist" },
]

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
type Pt = [number, number]
const lerpPts = (a: Pt[], b: Pt[], t: number) => a.map(([x, y], i) => `${x + (b[i][0] - x) * t},${y + (b[i][1] - y) * t}`).join(" ")

/* ======================================================================
   ACTION SPIRAL — as you scroll, the lid opens and the box's contents
   unwind out of it along a spiral, settling into an orbit.
   ====================================================================== */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] })
  const [pct, setPct] = useState(0)
  useMotionValueEvent(p, "change", (v) => setPct(Math.round(clamp((v - 0.05) / 0.75) * 100)))

  const lid = useTransform(p, [0, 0.14], [0, 1])
  const textY = useTransform(p, [0.7, 1], [0, -60])
  const ringRot = useTransform(p, [0, 1], [0, 220])
  const ringScale = useTransform(p, [0, 0.6], [0.6, 1.05])
  const boxY = useTransform(p, [0, 0.8], [0, 30])
  const cueOp = useTransform(p, [0, 0.06], [1, 0])

  return (
    <section ref={ref} className="relative h-[240vh] lg:h-[300vh]" aria-labelledby="hero-title">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden pt-24 lg:grid lg:grid-cols-[1.05fr_1fr] lg:items-center lg:pt-16">
        {/* backdrop */}
        <div className="pixel-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_60%_at_70%_50%,black,transparent)]" aria-hidden />
        <div className="pointer-events-none absolute -right-40 top-1/4 size-[60vw] rounded-full bg-navy-lift/60 blur-[120px]" aria-hidden />

        <motion.div style={{ y: textY }} className="relative z-10 px-5 sm:px-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="glass kicker inline-flex items-center gap-2 rounded-full px-4 py-2 text-cream"
          >
            <span className="size-1.5 animate-pulse rounded-full bg-coral" />
            Box no. {pad2(currentCity.box)} · ships from {currentCity.name}<span className="hidden sm:inline">, {currentCity.state}</span>
          </motion.p>
          <h1 id="hero-title" className="display mt-5 text-[clamp(2.9rem,7.4vw,7.2rem)] lg:mt-7">
            {["Open a", "different city", "every month."].map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.1, delay: 0.15 + i * 0.1, ease }}
                >
                  {i === 1 ? (
                    <em className="not-italic">
                      different{" "}
                      <Shimmer tone="coral" className="italic">
                        city
                      </Shimmer>
                    </em>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease }}
            className="mt-4 max-w-md text-[15px] text-cream-dim sm:mt-5 sm:text-lg lg:mt-7"
          >
            Each box is packed by hand with things made by small shops in one U.S. city. Taste it, light it, hang it up, then go
            find the real place.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.62, ease }}
            className="mt-6 flex flex-wrap items-center gap-3 lg:mt-9"
          >
            <Link href="/plans" className="btn btn-coral">
              Pick a plan <span aria-hidden>→</span>
            </Link>
            <Link href="/cities#austin" className="btn btn-ghost hidden sm:inline-flex">
              Peek inside this month&apos;s box
            </Link>
          </motion.div>
          <motion.p style={{ opacity: cueOp }} className="pixel mt-10 hidden text-xs text-cream/60 lg:block">
            ↓ scroll to unpack
          </motion.p>
        </motion.div>

        {/* stage */}
        <div className="relative mx-auto mt-2 aspect-square w-[min(90vw,42vh)] flex-none sm:w-[min(80vw,52vh)] lg:mt-0 lg:w-[min(46vw,80vh)]">
          {/* rotating postmark ring */}
          <motion.svg style={{ rotate: ringRot, scale: ringScale }} viewBox="0 0 400 400" className="absolute inset-0 size-full opacity-60" aria-hidden>
            <defs>
              <path id="ring" d="M200,200 m-170,0 a170,170 0 1,1 340,0 a170,170 0 1,1 -340,0" />
            </defs>
            <circle cx="200" cy="200" r="186" fill="none" stroke="rgba(244,237,224,.25)" strokeDasharray="2 7" />
            <text className="pixel" fontSize="11" fill="rgba(244,237,224,.55)" letterSpacing="4">
              <textPath href="#ring">
                {`MARLOWBY · BOX ${pad2(currentCity.box)} · ${currentCity.name.toUpperCase()} TX · PACKED BY HAND · THIS SIDE UP · `}
              </textPath>
            </text>
          </motion.svg>

          <motion.div style={{ y: boxY }} className="absolute inset-x-[20%] top-[32%]">
            <OpenBox lid={lid} />
          </motion.div>

          {contents.map((c, i) => (
            <SpiralItem key={c.icon} i={i} n={contents.length} p={p} {...c} />
          ))}

          {/* ASCII unpack meter */}
          <div className="ascii absolute inset-x-0 bottom-1 text-center text-[11px] text-cream/70 sm:text-xs" aria-hidden>
            {`[${"#".repeat(Math.round(pct / 5)).padEnd(20, ".")}] unpacking ${String(pct).padStart(3, " ")}%`}
          </div>
        </div>
      </div>
    </section>
  )
}

function SpiralItem({
  i,
  n,
  p,
  icon,
  maker,
  what,
}: {
  i: number
  n: number
  p: MotionValue<number>
  icon: SpriteName
  maker: string
  what: string
}) {
  const local = (v: number) => easeOut(clamp((v - 0.08 - i * 0.045) / 0.6))
  const base = -Math.PI / 2 - Math.PI / 3 + (i / n) * Math.PI * 2
  const R = 41 // % of stage
  const pos = (v: number) => {
    const t = local(v)
    const theta = base + (1 - t) * Math.PI * 2.6 + v * 0.6
    const rad = t * R
    return [Math.cos(theta) * rad, Math.sin(theta) * rad * 0.86 - 4 + (1 - t) * 6] as const
  }
  const left = useTransform(p, (v) => `${50 + pos(v)[0]}%`)
  const top = useTransform(p, (v) => `${50 + pos(v)[1]}%`)
  const scale = useTransform(p, (v) => 0.15 + local(v) * 0.85)
  const rotate = useTransform(p, (v) => (1 - local(v)) * -220 + (i % 2 ? 6 : -6))
  const opacity = useTransform(p, (v) => clamp(local(v) * 5))

  return (
    <motion.div
      className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
      style={{ left, top, scale, rotate, opacity }}
    >
      <div className="paper flex w-[clamp(96px,11vw,148px)] items-center gap-2 rounded-lg p-1.5 pr-2.5 shadow-[0_18px_30px_-12px_rgba(0,0,0,0.6)]">
        <div className="grid size-9 flex-none place-items-center rounded-md bg-navy p-1 sm:size-11">
          <Pixel name={icon} className="size-full" />
        </div>
        <div className="min-w-0 leading-tight">
          <p className="hidden truncate font-mono text-[9px] tracking-wider text-navy/60 uppercase sm:block">{maker}</p>
          <p className="text-[10px] font-semibold leading-tight sm:truncate sm:text-xs">{what}</p>
        </div>
      </div>
    </motion.div>
  )
}

function OpenBox({ lid }: { lid: MotionValue<number> }) {
  const left = useTransform(lid, (t) =>
    lerpPts(
      [[40, 112], [40, 106], [150, 104], [150, 112]],
      [[40, 112], [10, 62], [94, 52], [118, 104]],
      t,
    ),
  )
  const right = useTransform(lid, (t) =>
    lerpPts(
      [[260, 112], [260, 106], [150, 104], [150, 112]],
      [[260, 112], [290, 62], [206, 52], [182, 104]],
      t,
    ),
  )
  const back = useTransform(lid, (t) =>
    lerpPts(
      [[54, 100], [54, 99], [246, 99], [246, 100]],
      [[54, 100], [64, 34], [236, 34], [246, 100]],
      t,
    ),
  )
  return (
    <svg viewBox="0 0 300 230" className="w-full overflow-visible drop-shadow-[0_40px_40px_rgba(0,0,0,0.45)]" role="img" aria-label={`An open shipping box stamped ${currentCity.name}, Box ${pad2(currentCity.box)}`}>
      <motion.polygon points={back} fill="#1b2a4c" stroke="#f4ede0" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="54,100 246,100 260,112 40,112" fill="#0d1730" />
      <motion.polygon points={left} fill="#22335c" stroke="#f4ede0" strokeWidth="1.5" strokeLinejoin="round" />
      <motion.polygon points={right} fill="#22335c" stroke="#f4ede0" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="40,112 260,112 250,216 50,216" fill="#22335c" stroke="#f4ede0" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="40,112 260,112 257,128 43,128" fill="#1b2a4c" />
      <rect x="132" y="112" width="36" height="104" fill="#ff6b5b" />
      <text x="150" y="164" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="7.5" fill="#14213d" letterSpacing="1.5" transform="rotate(-90 150 164)">
        THIS SIDE UP ↑
      </text>
      {/* shipping label with barcode */}
      <g transform="translate(60 140)">
        <rect width="58" height="46" rx="2" fill="#f4ede0" />
        <text x="5" y="11" fontFamily="var(--font-mono)" fontSize="6" fill="#14213d">
          SHIP TO
        </text>
        <rect x="5" y="15" width="40" height="2" fill="#14213d" opacity=".5" />
        <rect x="5" y="20" width="30" height="2" fill="#14213d" opacity=".5" />
        {Array.from({ length: 22 }).map((_, k) => (
          <rect key={k} x={5 + k * 2.2} y="28" width={k % 3 ? 1 : 1.6} height="12" fill="#14213d" />
        ))}
      </g>
      <g transform="rotate(-12 222 174)">
        <circle cx="222" cy="174" r="27" fill="none" stroke="#f4ede0" strokeWidth="1.6" />
        <circle cx="222" cy="174" r="22" fill="none" stroke="#f4ede0" strokeWidth=".8" strokeDasharray="2.5 2.5" />
        <text x="222" y="172" textAnchor="middle" fontFamily="var(--font-fraunces)" fontSize="10" fill="#f4ede0">
          {currentCity.name}
        </text>
        <text x="222" y="184" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="7" fill="#f4ede0">
          BOX {pad2(currentCity.box)}
        </text>
      </g>
    </svg>
  )
}

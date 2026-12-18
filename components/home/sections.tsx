"use client"

import { motion, useInView } from "motion/react"
import Link from "next/link"
import { useRef, useState } from "react"

import { AsciiRoute } from "@/components/art/ascii-map"
import { AsciiSlip } from "@/lib/ascii"
import { Botanical, BotanicalPlate } from "@/components/art/botanical"
import { InkLandscape, Seal } from "@/components/art/ink"
import { Pixel, PixelSwap, type SpriteName } from "@/components/art/pixel"
import { NumberPop, Scramble, Shimmer, ZeroGravity } from "@/components/fx/effects"
import { MaskHeading, Reveal } from "@/components/fx/reveal"
import { cities, currentCity, makerCount, pad2 } from "@/lib/data"

/* --------------------------------------------------------------- ticker */
export function Ticker() {
  const words = cities.flatMap((c) => [`${c.name.toUpperCase()} · BOX ${pad2(c.box)}`, "✦"])
  const row = [...words, ...words, ...words]
  return (
    <div className="relative -rotate-1 border-y border-navy/20 bg-coral py-3 text-navy" aria-hidden>
      <div className="marquee flex w-max gap-8 whitespace-nowrap pixel text-sm" style={{ ["--speed" as string]: "38s" }}>
        {[...row, ...row].map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------- route: ASCII + pixels */
export function RouteSection() {
  return (
    <section className="relative py-28 md:py-36" aria-labelledby="route-title">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-end">
          <div>
            <p className="kicker text-coral">The route · tracking live</p>
            <MaskHeading id="route-title" lines={["One city a month.", "Follow the van."]} className="display mt-4 text-[clamp(2.4rem,5.4vw,4.6rem)]" />
          </div>
          <Reveal>
            <p className="max-w-lg text-lg text-cream-dim">
              We plan the route a season ahead and reveal each stop a few days before it ships. Last month was Portland. This
              month, Austin. Then the lake, then the moss.
            </p>
          </Reveal>
        </div>

        <div className="crt relative mt-14 overflow-hidden rounded-3xl border border-cream/10 p-4 sm:p-8">
          <div className="mb-4 flex items-center justify-between font-mono text-[11px] text-cream/60">
            <span className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-coral" />
              <span className="size-2 rounded-full bg-cream/30" />
              <span className="size-2 rounded-full bg-cream/30" />
              <span className="ml-3">marlowby://route</span>
            </span>
            <span className="pixel hidden sm:inline">SEASON 01</span>
          </div>
          <AsciiRoute />
          <Terminal />
        </div>

        <ol className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {cities.map((c, i) => (
            <motion.li
              key={c.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl border p-5 ${c.status === "This month" ? "border-coral bg-coral/10" : "border-cream/12 bg-navy-lift/30"}`}
            >
              <div className="flex items-start justify-between">
                <span className="pixel text-[10px] text-cream/60">BOX</span>
                <Pixel name={c.status === "This month" ? "pin" : c.status === "Previous box" ? "check" : "mail"} className="size-7" />
              </div>
              <NumberPop value={c.box} pad={2} className="display mt-1 text-6xl" delay={i * 0.1} />
              <p className="mt-2 font-display text-xl">{c.name}</p>
              <p className={`pixel mt-1 text-[10px] ${c.status === "This month" ? "text-coral" : "text-cream/60"}`}>{c.status.toUpperCase()}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Terminal() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" })
  const lines = [
    `$ marlowby track --box ${pad2(currentCity.box)}`,
    `> city .................. ${currentCity.name.toUpperCase()}, ${currentCity.abbr}`,
    `> makers confirmed ...... ${currentCity.items.length} / ${currentCity.items.length}`,
    `> packed by hand ........ yes`,
    `> next stop ............. CHICAGO, IL`,
    `> status ................ ships at launch`,
  ]
  return (
    <div ref={ref} className="ascii mt-6 border-t border-cream/10 pt-5 text-xs text-cream/80 sm:text-sm">
      {lines.map((l, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -6 }}
          animate={inView ? { opacity: 1, x: 0 } : undefined}
          transition={{ delay: 0.25 + i * 0.28, duration: 0.2 }}
          className={i === 0 ? "text-coral" : ""}
        >
          {l}
        </motion.div>
      ))}
      <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : undefined} transition={{ delay: 2 }} className="caret" />
    </div>
  )
}

/* ---------------------------------------------- how it works: ICON SWAP */
const steps: { icon: SpriteName; title: string; body: string; tag: string }[] = [
  { icon: "box", tag: "CHOOSE", title: "Choose a size and how often.", body: "Postcard, Parcel, or Crate. Monthly, or skip whenever life gets busy. No contracts." },
  { icon: "pin", tag: "REVEAL", title: "We reveal the city.", body: "A few days before shipping, the pin drops. We pack it with makers from one place, by hand." },
  { icon: "map", tag: "EXPLORE", title: "Open it. Plan the trip.", body: "Read the maker cards, follow the guide card, and go find the real shops when you visit." },
]

export function HowItWorks() {
  const [active, setActive] = useState(0)
  return (
    <section className="relative bg-navy-deep py-28 md:py-36" aria-labelledby="how-title">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="kicker text-coral">How it works</p>
        <h2 id="how-title" className="display mt-4 text-[clamp(2.4rem,5.4vw,4.6rem)]">
          Three steps, <span className="italic text-coral">one</span> doorstep.
        </h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          {/* sticky pixel icon — swaps with the active step */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="pixel-grid relative mx-auto aspect-square w-full max-w-[420px] overflow-hidden rounded-[28px] border border-cream/12 bg-navy p-10">
              <PixelSwap name={steps[active].icon} className="size-full" title={steps[active].title} />
              <div className="pixel absolute inset-x-0 bottom-4 flex justify-between px-6 text-[11px] text-cream/60">
                <span>STEP {pad2(active + 1)}/03</span>
                <span className="text-coral">{steps[active].tag}</span>
              </div>
              <div className="absolute right-5 top-5 flex gap-1.5">
                {steps.map((s, i) => (
                  <span key={s.tag} className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-coral" : "w-1.5 bg-cream/30"}`} />
                ))}
              </div>
            </div>
          </div>

          <ol className="grid gap-6">
            {steps.map((s, i) => (
              <Step key={s.tag} i={i} onActive={() => setActive(i)} active={active === i} {...s} />
            ))}
            <li className="pt-6">
              <pre className="ascii paper overflow-x-auto rounded-xl p-5 text-[11px] leading-[1.35] sm:text-[13px]" aria-label={`Sample packing slip for ${currentCity.name}`}>
                {AsciiSlip({
                  city: `${currentCity.name}, ${currentCity.abbr} · box ${pad2(currentCity.box)}`,
                  rows: [
                    ["Sample Roastery coffee", "12 oz"],
                    ["Example Candle Co.", "Soy"],
                    ["Placeholder Print Shop", "Cards"],
                    ["Sample Pepper Co.", "Hot"],
                    ["Local guide card", "Map"],
                  ],
                  width: 44,
                })}
              </pre>
            </li>
          </ol>
        </div>
      </div>
    </section>
  )
}

function Step({
  i,
  title,
  body,
  icon,
  active,
  onActive,
}: {
  i: number
  title: string
  body: string
  icon: SpriteName
  tag: string
  active: boolean
  onActive: () => void
}) {
  return (
    <motion.li
      onViewportEnter={onActive}
      viewport={{ margin: "-45% 0px -45% 0px" }}
      className={`flex min-h-[42vh] gap-6 rounded-3xl border p-7 transition-colors duration-500 sm:p-9 ${active ? "border-cream/25 bg-navy-lift/50" : "border-cream/8"}`}
    >
      <span className={`display text-6xl transition-colors duration-500 ${active ? "text-coral" : "text-cream/20"}`}>{pad2(i + 1)}</span>
      <div>
        <Pixel name={icon} className="size-8 lg:hidden" />
        <h3 className="mt-2 text-3xl lg:mt-0">{title}</h3>
        <p className="mt-3 max-w-md text-lg text-cream-dim">{body}</p>
      </div>
    </motion.li>
  )
}

/* ---------------------------------------- botanical plates + holo foil */
export function Plates() {
  return (
    <section className="relative overflow-hidden py-28 md:py-36" aria-labelledby="plates-title">
      <Botanical kind="fern" stroke="rgba(244,237,224,.12)" washes={false} className="pointer-events-none absolute -left-24 top-10 hidden h-[110%] md:block" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="kicker text-coral">The collection</p>
            <h2 id="plates-title" className="display mt-4 text-[clamp(2.4rem,5.4vw,4.6rem)]">
              Every city gets <br />
              <Shimmer>its own plate.</Shimmer>
            </h2>
          </div>
          <Reveal>
            <p className="max-w-lg text-lg text-cream-dim">
              Each box ships with a botanical print of the city&apos;s signature plant, hand-tinted and foil-stamped with its box
              number. Collect the route, frame the wall.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cities.map((c, i) => (
            <motion.li
              key={c.id}
              initial={{ opacity: 0, y: 80, rotate: i % 2 ? 4 : -4 }}
              whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1.2 : -1.2 }}
              whileHover={{ rotate: 0, y: -10, scale: 1.02 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ type: "spring", stiffness: 90, damping: 16, delay: i * 0.08 }}
            >
              <Link href={`/cities#${c.id}`} aria-label={`${c.name}: ${c.plant.common}, plate ${c.plant.plate}`}>
                <BotanicalPlate
                  kind={c.plant.kind}
                  plate={c.plant.plate}
                  latin={c.plant.latin}
                  common={c.plant.common}
                  city={`${c.name}, ${c.abbr}`}
                  className="aspect-[3/4.4]"
                  delay={i * 0.15}
                />
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* --------------------------- mission: ink painting + glass + zero gravity */
export function Mission() {
  return (
    <section className="relative isolate min-h-[120vh] overflow-hidden py-32" aria-labelledby="mission-title">
      <InkLandscape className="absolute inset-0 -z-10 size-full" />
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-navy to-transparent" aria-hidden />

      <ZeroGravity
        items={[
          { node: <Pixel name="postcard" className="w-16" />, x: "8%", y: "18%", speed: 1.2, spin: 30 },
          { node: <Botanical kind="coneflower" stroke="rgba(244,237,224,.7)" washes={false} className="w-24" />, x: "80%", y: "8%", speed: 0.7, spin: 40 },
          { node: <Pixel name="heart" className="w-10" />, x: "88%", y: "56%", speed: 1.5, spin: 25 },
          { node: <Seal className="w-14" label="町" />, x: "14%", y: "68%", speed: 0.9, spin: 18 },
          { node: <Pixel name="coffee" className="w-12" />, x: "60%", y: "80%", speed: 1.1, spin: 35 },
          { node: <Botanical kind="fern" stroke="rgba(244,237,224,.55)" washes={false} className="w-20" />, x: "32%", y: "4%", speed: 0.6, spin: 50 },
          { node: <Pixel name="spark" className="w-8" />, x: "48%", y: "28%", speed: 1.8, spin: 90 },
          { node: <Pixel name="mail" className="w-12" />, x: "72%", y: "36%", speed: 1.3, spin: 22 },
        ]}
      />

      <div className="relative mx-auto flex max-w-7xl flex-col items-start px-5 pt-[18vh] md:px-8">
        <Reveal className="w-full max-w-2xl">
          <figure className="glass relative rounded-[28px] p-8 sm:p-12">
            <Seal className="absolute -right-4 -top-6 w-16 rotate-6 sm:w-20" />
            <p className="kicker text-coral">Our mission</p>
            <blockquote className="mt-5 font-display text-[clamp(1.7rem,3.4vw,2.8rem)] leading-[1.12]" style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1' }}>
              “The best part of a city is rarely on the postcard. It is the bakery two streets back, and we want you to meet it.”
            </blockquote>
            <figcaption className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <h2 id="mission-title" className="max-w-sm text-base font-normal tracking-normal text-cream-dim" style={{ fontFamily: "var(--font-sans)" }}>
                Put real money and real names behind the small businesses that make a place worth visiting.
              </h2>
              <Link href="/about" className="btn btn-cream">
                Read our story
              </Link>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------- stats: NUMBER POP IN */
export function Stats() {
  const stats = [
    { v: cities.length, label: "cities on the route", note: "season one" },
    { v: makerCount, label: "independent makers", note: "and counting" },
    { v: 0, label: "chains allowed", note: "ever" },
    { v: 0, label: "fees to skip or cancel", note: "no contracts", prefix: "$" },
  ]
  return (
    <section className="border-y border-cream/10 bg-navy-deep" aria-label="Marlowby in numbers">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className={`flex flex-col gap-2 border-cream/10 px-6 py-12 md:px-10 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
            <dt className="order-2 text-cream-dim">
              {s.label}
              <span className="pixel mt-1 block text-[10px] text-coral">{s.note.toUpperCase()}</span>
            </dt>
            <dd className="order-1">
              <NumberPop value={s.v} prefix={s.prefix} pad={s.v ? 2 : 1} className="display text-[clamp(3.5rem,7vw,6rem)]" delay={i * 0.12} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

/* ------------------------------------------------------ section heading */
export function Kicked({ kicker, children, className }: { kicker: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className="kicker text-coral">
        <Scramble text={kicker} />
      </p>
      {children}
    </div>
  )
}

import type { Metadata } from "next"

import { Botanical } from "@/components/art/botanical"
import { BrushStroke, InkLandscape, Seal } from "@/components/art/ink"
import { Pixel } from "@/components/art/pixel"
import { CtaBand } from "@/components/cta-band"
import { NumberPop, Shimmer, ZeroGravity } from "@/components/fx/effects"
import { MaskHeading, Reveal } from "@/components/fx/reveal"

export const metadata: Metadata = { title: "About", description: "Marlowby began with a simple idea: the best way to get to know a city is through the people who make things there." }

const checks = [
  { t: "Independent.", b: "Owned and run by people in the city, not a chain." },
  { t: "Made nearby.", b: "Crafted, baked, printed, or grown locally." },
  { t: "Worth a story.", b: "There is a person and a reason behind every item." },
]

const promises = [
  { icon: "heart" as const, t: "Real names", b: "Every item in your box credits the maker, with a card that tells you who they are and where to find them." },
  { icon: "spark" as const, t: "Fair partnerships", b: "We buy from makers at fair prices and pay on time, so a Marlowby order helps a business plan ahead." },
  { icon: "box" as const, t: "Honest packing", b: "No filler. If something is in the box, it earned its spot, and the packing slip lists it all." },
]

export default function AboutPage() {
  return (
    <>
      {/* Ink hero */}
      <section className="relative isolate min-h-[100svh] overflow-hidden pb-24 pt-40">
        <InkLandscape className="absolute inset-0 -z-10 size-full" enso={false} />
        <div className="absolute inset-x-0 top-0 -z-10 h-56 bg-gradient-to-b from-navy via-navy/70 to-transparent" aria-hidden />
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="kicker text-coral">About Marlowby</p>
          <MaskHeading as="h1" lines={["A box that", <span key="s" className="italic">sends you somewhere.</span>]} className="display mt-5 max-w-4xl text-[clamp(3rem,8vw,7rem)]" />
          <Reveal delay={0.3} className="glass mt-10 max-w-xl rounded-3xl p-7">
            <p className="text-lg text-cream/90">
              Marlowby began with a simple idea: the best way to get to know a city is through the people who make things there.
            </p>
          </Reveal>
        </div>
        <Seal className="absolute bottom-16 right-[8%] w-20 rotate-6 md:w-24" />
      </section>

      {/* Mission */}
      <section className="relative overflow-hidden py-28 md:py-36" aria-labelledby="mission-title">
        <ZeroGravity
          items={[
            { node: <Pixel name="mail" className="w-14" />, x: "6%", y: "10%", speed: 1.1 },
            { node: <Botanical kind="bluebonnet" stroke="rgba(244,237,224,.5)" washes={false} className="w-20" />, x: "88%", y: "4%", speed: 0.7, spin: 30 },
            { node: <Pixel name="heart" className="w-9" />, x: "82%", y: "70%", speed: 1.4 },
            { node: <Seal className="w-12" label="店" />, x: "4%", y: "78%", speed: 0.9 },
          ]}
        />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-2 lg:items-center">
          <blockquote className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.1]" style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1' }}>
            “The best part of a city is rarely on the postcard. It is the bakery <Shimmer tone="coral">two streets back</Shimmer>, and we want you to meet it.”
          </blockquote>
          <Reveal>
            <h2 id="mission-title" className="kicker text-coral">
              Our mission
            </h2>
            <BrushStroke className="mt-2 h-4 w-40 text-coral" />
            <p className="mt-6 text-lg text-cream-dim">
              We put real money and real names behind the small businesses that make a place worth visiting. Every box introduces you
              to the makers by name, tells you their story, and points you toward the shop so you can visit in person.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Three checks — numbers pop */}
      <section className="bg-navy-deep py-28 md:py-36" aria-labelledby="checks-title">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="kicker text-coral">How we choose makers</p>
              <h2 id="checks-title" className="display mt-4 text-[clamp(2.4rem,5.4vw,4.6rem)]">
                Three checks. No exceptions.
              </h2>
            </div>
            <p className="max-w-md text-lg text-cream-dim">Every business in a Marlowby box has to pass the same three checks.</p>
          </div>
          <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-cream/10 bg-cream/10 md:grid-cols-3">
            {checks.map((c, i) => (
              <li key={c.t} className="bg-navy-deep p-8 md:p-10">
                <NumberPop value={i + 1} pad={2} className="display text-8xl text-coral" delay={i * 0.15} />
                <h3 className="mt-6 text-3xl">{c.t}</h3>
                <p className="mt-3 text-lg text-cream-dim">{c.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Promise — frosted glass over a quiet ink backdrop */}
      <section className="relative isolate overflow-hidden py-28 md:py-36" aria-labelledby="promise-title">
        <InkLandscape className="absolute inset-0 -z-10 size-full opacity-70" sun={false} />
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="kicker text-coral">Our promise</p>
          <h2 id="promise-title" className="display mt-4 text-[clamp(2.4rem,5.4vw,4.6rem)]">
            What you can count on.
          </h2>
          <ul className="mt-16 grid gap-6 md:grid-cols-3">
            {promises.map((p, i) => (
              <li key={p.t}>
                <Reveal delay={i * 0.1} className="glass h-full rounded-3xl p-8">
                  <div className="grid size-14 place-items-center rounded-xl bg-navy/70 p-2.5 ring-1 ring-cream/15">
                    <Pixel name={p.icon} className="size-full" />
                  </div>
                  <h3 className="mt-6 text-3xl">{p.t}</h3>
                  <p className="mt-3 text-cream-dim">{p.b}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Come explore with us." lead="Pick a plan and your first city is on its way." form={false} />
    </>
  )
}

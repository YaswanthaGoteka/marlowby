import Link from "next/link"

import { CtaBand } from "@/components/cta-band"
import { Hero } from "@/components/home/hero"
import { HowItWorks, Mission, Plates, RouteSection, Stats, Ticker } from "@/components/home/sections"
import { Reveal } from "@/components/fx/reveal"
import { PlanTickets } from "@/components/plan-tickets"

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <RouteSection />
      <HowItWorks />
      <Plates />
      <section className="relative overflow-hidden py-28 md:py-36" aria-labelledby="plans-title">
        <div className="pointer-events-none absolute left-1/2 top-1/3 size-[70vw] -translate-x-1/2 rounded-full bg-navy-lift/50 blur-[140px]" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="kicker text-coral">Plans</p>
              <h2 id="plans-title" className="display mt-4 text-[clamp(2.4rem,5.4vw,4.6rem)]">
                Pick your postage.
              </h2>
            </div>
            <Reveal>
              <Link href="/plans" className="link-under text-cream-dim hover:text-cream">
                Compare plans in detail →
              </Link>
            </Reveal>
          </div>
          <div className="mt-16">
            <PlanTickets />
          </div>
        </div>
      </section>
      <Mission />
      <Stats />
      <CtaBand />
    </>
  )
}

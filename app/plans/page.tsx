import type { Metadata } from "next"

import { Botanical } from "@/components/art/botanical"
import { Pixel } from "@/components/art/pixel"
import { CtaBand } from "@/components/cta-band"
import { Faq } from "@/components/faq"
import { Reveal } from "@/components/fx/reveal"
import { PageHero } from "@/components/page-hero"
import { PlanTickets } from "@/components/plan-tickets"
import { compareRows, plans } from "@/lib/data"

export const metadata: Metadata = { title: "Plans", description: "Three box sizes, one new city every month. Skip a month or cancel whenever you like." }

export default function PlansPage() {
  return (
    <>
      <PageHero
        kicker="Plans"
        title={["Pick your", <span key="p" className="italic text-coral">postage.</span>]}
        lead="Three box sizes, one new city every month. Skip a month or cancel whenever you like."
        art={<Botanical kind="coneflower" stroke="rgba(244,237,224,.14)" washes={false} className="pointer-events-none absolute -right-10 top-10 h-[120%]" />}
      />

      <section className="relative pb-24" aria-label="Choose a plan">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <PlanTickets />
        </div>
      </section>

      {/* comparison — frosted glass table */}
      <section className="relative overflow-hidden py-24" aria-labelledby="compare-title">
        <div className="pointer-events-none absolute left-1/4 top-1/3 size-[40vw] rounded-full bg-coral/20 blur-[120px]" aria-hidden />
        <div className="pointer-events-none absolute right-10 top-10 size-[30vw] rounded-full bg-navy-lift blur-[100px]" aria-hidden />
        <div className="relative mx-auto max-w-5xl px-5 md:px-8">
          <p className="kicker text-coral">Side by side</p>
          <h2 id="compare-title" className="display mt-4 text-[clamp(2.2rem,5vw,4rem)]">
            What is in each plan
          </h2>
          <Reveal className="glass mt-12 overflow-x-auto rounded-[28px]">
            <table className="w-full min-w-[560px] text-left">
              <caption className="sr-only">Plan comparison</caption>
              <thead>
                <tr className="border-b border-cream/15">
                  <th scope="col" className="kicker p-5 font-normal text-cream-dim sm:p-6">
                    Feature
                  </th>
                  {plans.map((p) => (
                    <th key={p.id} scope="col" className={`p-5 font-display text-2xl font-medium sm:p-6 ${p.featured ? "text-coral" : ""}`}>
                      {p.id}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.label} className="border-b border-cream/8 last:border-0">
                    <th scope="row" className="p-5 font-normal text-cream-dim sm:px-6">
                      {r.label}
                    </th>
                    {r.values.map((v, i) => (
                      <td key={i} className="p-5 sm:px-6">
                        {typeof v === "string" ? (
                          <span className="font-mono">{v}</span>
                        ) : v ? (
                          <span className="inline-grid size-7 place-items-center rounded-md bg-cream/10 p-1">
                            <Pixel name="check" className="size-full" title="Included" />
                          </span>
                        ) : (
                          <span className="inline-grid size-7 place-items-center rounded-md p-1.5 opacity-60">
                            <Pixel name="cross" className="size-full" title="Not included" />
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="py-24" aria-labelledby="faq-title">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="kicker text-coral">FAQ</p>
            <h2 id="faq-title" className="display mt-4 text-[clamp(2.2rem,5vw,4rem)]">
              Questions people ask
            </h2>
          </div>
          <Faq />
        </div>
      </section>

      <CtaBand title="Ready to pick a city?" form={false} />
    </>
  )
}

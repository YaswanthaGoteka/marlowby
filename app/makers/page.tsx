import type { Metadata } from "next"

import { Botanical } from "@/components/art/botanical"
import { SuggestForm } from "@/components/forms"
import { Shimmer } from "@/components/fx/effects"
import { MakerDirectory } from "@/components/maker-directory"
import { PageHero } from "@/components/page-hero"
import { makerCount } from "@/lib/data"

export const metadata: Metadata = { title: "Our makers", description: "Every item comes from an independent business in the city we are visiting." }

export default function MakersPage() {
  return (
    <>
      <PageHero
        kicker="Our makers"
        title={["The people", <span key="b">behind the <em className="text-coral">box.</em></span>]}
        lead={`Every item comes from an independent business in the city we are visiting. ${makerCount} makers so far. Search by name, product, or city.`}
        art={<Botanical kind="magnolia" stroke="rgba(244,237,224,.13)" washes={false} className="pointer-events-none absolute -right-20 top-6 h-[115%]" />}
      />

      <section className="pb-28" aria-label="Maker directory">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <MakerDirectory />
        </div>
      </section>

      <section id="suggest" className="relative overflow-hidden bg-navy-deep py-28" aria-labelledby="suggest-title">
        <Botanical kind="fern" stroke="rgba(244,237,224,.1)" washes={false} className="pointer-events-none absolute -left-24 top-0 h-full" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="kicker text-coral">Nominate a shop</p>
            <h2 id="suggest-title" className="display mt-4 text-[clamp(2.4rem,5.4vw,4.6rem)]">
              Know a great <Shimmer>local business?</Shimmer>
            </h2>
            <p className="mt-6 max-w-md text-lg text-cream-dim">
              Tell us who deserves a spot in a future box. We look for independent, locally made, and well loved.
            </p>
          </div>
          <SuggestForm />
        </div>
      </section>
    </>
  )
}

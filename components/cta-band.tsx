import Link from "next/link"

import { Botanical } from "@/components/art/botanical"
import { Shimmer } from "@/components/fx/effects"
import { WaitlistForm } from "@/components/forms"

/** Closing CTA: botanical sprigs, organic shimmer heading, optional shipping-label form. */
export function CtaBand({
  title = "Where should we send it?",
  lead = "Your first box ships when we launch. Reserve a spot on the route now.",
  form = true,
}: {
  title?: string
  lead?: string
  form?: boolean
}) {
  return (
    <section className="relative overflow-hidden py-28 md:py-36" aria-labelledby="cta-title">
      <Botanical kind="bluebonnet" stroke="rgba(244,237,224,.16)" washes={false} className="pointer-events-none absolute -bottom-10 -left-10 h-[90%]" />
      <Botanical kind="magnolia" stroke="rgba(244,237,224,.14)" washes={false} className="pointer-events-none absolute -right-16 -top-8 hidden h-[80%] -scale-x-100 md:block" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="kicker text-coral">Reserve your box</p>
          <h2 id="cta-title" className="display mt-4 text-[clamp(2.8rem,6.4vw,5.6rem)]">
            <Shimmer>{title}</Shimmer>
          </h2>
          <p className="mt-6 max-w-md text-lg text-cream-dim">{lead}</p>
          {!form && (
            <Link href="/signup" className="btn btn-coral mt-8">
              Start my box <span aria-hidden>→</span>
            </Link>
          )}
        </div>
        {form && (
          <div className="lg:pl-10">
            <WaitlistForm />
          </div>
        )}
      </div>
    </section>
  )
}

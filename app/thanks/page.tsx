import type { Metadata } from "next"
import Link from "next/link"

import { Botanical } from "@/components/art/botanical"
import { Pixel } from "@/components/art/pixel"
import { ZeroGravity } from "@/components/fx/effects"
import { PageHero } from "@/components/page-hero"

export const metadata: Metadata = { title: "Thank you" }

export default function ThanksPage() {
  return (
    <div className="relative min-h-[90svh] overflow-hidden">
      <ZeroGravity
        items={[
          { node: <Pixel name="heart" className="w-12" />, x: "78%", y: "26%", speed: 1.3 },
          { node: <Pixel name="mail" className="w-16" />, x: "64%", y: "58%", speed: 0.9 },
          { node: <Pixel name="spark" className="w-10" />, x: "88%", y: "70%", speed: 1.6 },
          { node: <Botanical kind="coneflower" stroke="rgba(244,237,224,.6)" washes={false} className="w-24" />, x: "86%", y: "8%", speed: 0.6 },
        ]}
      />
      <PageHero kicker="Received" title={["Your label is", <span key="m" className="italic text-coral">in the mail.</span>]} lead="Thank you for joining Marlowby. We will email you as soon as your first city is on its way.">
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/cities" className="btn btn-coral">
            Peek at the cities
          </Link>
          <Link href="/" className="btn btn-ghost">
            Back home
          </Link>
        </div>
        <pre className="ascii mt-14 text-xs text-cream/60 sm:text-sm" aria-hidden>{`> label ......... printed
> route ......... reserved
> first box ...... ships at launch ✓`}</pre>
      </PageHero>
    </div>
  )
}

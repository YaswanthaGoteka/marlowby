import type { Metadata } from "next"
import { Suspense } from "react"

import { Botanical } from "@/components/art/botanical"
import { SignupForm } from "@/components/forms"
import { PageHero } from "@/components/page-hero"

export const metadata: Metadata = { title: "Sign up", description: "Fill out your shipping label and pick a plan. Your first box ships when we launch." }

export default function SignupPage() {
  return (
    <>
      <PageHero
        kicker="Sign up"
        title={["Where should", <span key="w" className="italic text-coral">we send it?</span>]}
        lead="Fill out your shipping label and pick a plan. Your first box ships when we launch."
        art={<Botanical kind="bluebonnet" stroke="rgba(244,237,224,.14)" washes={false} className="pointer-events-none absolute -right-8 top-10 h-[120%]" />}
      />
      <section className="pb-32" aria-label="Sign-up form">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <Suspense fallback={<div className="paper h-[640px] rounded-[28px]" />}>
            <SignupForm />
          </Suspense>
        </div>
      </section>
    </>
  )
}

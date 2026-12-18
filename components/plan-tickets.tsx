import Link from "next/link"

import { Pixel } from "@/components/art/pixel"
import { NumberPop, Tilt } from "@/components/fx/effects"
import { plans } from "@/lib/data"

/** Plan "postage tickets": 3D tilt on scroll + pointer, holographic foil, prices pop in. */
export function PlanTickets({ withCta = true }: { withCta?: boolean }) {
  return (
    <ul className="grid gap-6 md:grid-cols-3 md:gap-5 lg:gap-8">
      {plans.map((p, i) => (
        <li key={p.id} className={p.featured ? "md:-mt-6" : "md:mt-6"}>
          <Tilt holo holoStrength={p.featured ? 0.4 : 0.16} from={24 + i * 6} className="h-full">
            <article
              className={`relative flex h-full flex-col overflow-hidden rounded-[22px] p-7 ${
                p.featured ? "bg-cream text-navy" : "glass text-cream"
              }`}
            >
              {/* perforated ticket edge */}
              <div
                className={`absolute inset-x-0 top-[132px] h-0 border-t-2 border-dashed ${p.featured ? "border-navy/25" : "border-cream/20"}`}
                aria-hidden
              />
              <span className={`absolute -left-3 top-[121px] size-6 rounded-full ${p.featured ? "bg-navy" : "bg-navy"}`} aria-hidden />
              <span className={`absolute -right-3 top-[121px] size-6 rounded-full ${p.featured ? "bg-navy" : "bg-navy"}`} aria-hidden />

              <div className="flex items-start justify-between" style={{ transform: "translateZ(30px)" }}>
                <div>
                  <p className={`kicker ${p.featured ? "text-coral-deep" : "text-coral"}`}>{p.items}</p>
                  <h3 className="mt-2 font-display text-4xl" style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1' }}>
                    {p.id}
                  </h3>
                </div>
                {p.featured ? (
                  <span className="foil rotate-6 rounded-md px-2.5 py-1.5 font-mono text-[10px] font-semibold tracking-widest text-navy uppercase shadow">
                    Most sent
                  </span>
                ) : (
                  <Pixel name={i === 0 ? "postcard" : "box"} className="size-10 opacity-90" />
                )}
              </div>

              <div className="mt-12 flex items-end gap-1" style={{ transform: "translateZ(50px)" }}>
                <span className="font-display text-2xl">$</span>
                <NumberPop value={p.price} className="display text-7xl" delay={0.1 + i * 0.1} />
                <span className={`mb-2 font-mono text-xs ${p.featured ? "text-navy/60" : "text-cream-dim"}`}>/ month</span>
              </div>
              <p className={`mt-3 ${p.featured ? "text-navy/80" : "text-cream-dim"}`}>{p.blurb}</p>

              <ul className="mt-6 grid gap-2 text-sm">
                {p.perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2.5">
                    <span className={`grid size-5 place-items-center rounded ${p.featured ? "bg-navy" : "bg-cream/10"}`}>
                      <Pixel name="check" className="size-3.5" />
                    </span>
                    {perk}
                  </li>
                ))}
              </ul>

              {withCta && (
                <Link
                  href={`/signup?plan=${p.id}`}
                  className={`btn mt-8 justify-center ${p.featured ? "btn-coral" : "btn-ghost"}`}
                  style={{ transform: "translateZ(40px)" }}
                >
                  Choose {p.id}
                </Link>
              )}
            </article>
          </Tilt>
        </li>
      ))}
    </ul>
  )
}

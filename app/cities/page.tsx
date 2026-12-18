import type { Metadata } from "next"
import Link from "next/link"

import { AsciiRoute } from "@/components/art/ascii-map"
import { AsciiSlip } from "@/lib/ascii"
import { BotanicalPlate } from "@/components/art/botanical"
import { BrushStroke } from "@/components/art/ink"
import { Pixel, type SpriteName } from "@/components/art/pixel"
import { CtaBand } from "@/components/cta-band"
import { NumberPop, Tilt } from "@/components/fx/effects"
import { Reveal } from "@/components/fx/reveal"
import { PageHero } from "@/components/page-hero"
import { cities, pad2, type Category } from "@/lib/data"

export const metadata: Metadata = { title: "Cities", description: "Every stop on the Marlowby route: Portland, Austin, Chicago and Savannah." }

const catIcon: Record<Category, SpriteName> = { "Food and drink": "coffee", Home: "candle", "Art and print": "postcard" }

export default function CitiesPage() {
  return (
    <>
      <PageHero
        kicker="The route"
        title={["Four cities.", <span key="s" className="italic text-coral">One season.</span>]}
        lead="Every stop gets its own box, its own makers, and its own botanical plate. Here is where we have been and where we are heading."
      >
        <div className="crt mt-14 rounded-3xl border border-cream/10 p-4 sm:p-8">
          <AsciiRoute />
        </div>
      </PageHero>

      {cities.map((c, idx) => {
        const now = c.status === "This month"
        return (
          <section key={c.id} id={c.id} className={`relative scroll-mt-24 py-24 md:py-32 ${idx % 2 ? "bg-navy-deep" : ""}`} aria-labelledby={`${c.id}-title`}>
            <div className={`mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start ${idx % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div className="lg:sticky lg:top-28">
                <Tilt from={18} intensity={6} className="mx-auto max-w-sm">
                  <BotanicalPlate kind={c.plant.kind} plate={c.plant.plate} latin={c.plant.latin} common={c.plant.common} city={`${c.name}, ${c.abbr}`} className="aspect-[3/4.4]" />
                </Tilt>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`pixel rounded-full px-3 py-1.5 text-[11px] ${now ? "bg-coral text-navy" : "bg-cream/10 text-cream"}`}>{c.status.toUpperCase()}</span>
                  <span className="kicker text-cream-dim">
                    {c.state} · Box <NumberPop value={c.box} pad={2} className="text-cream" />
                  </span>
                </div>
                <h2 id={`${c.id}-title`} className="display mt-5 text-[clamp(3.2rem,8vw,7rem)]">
                  {c.name}
                </h2>
                <BrushStroke className={`-mt-2 h-5 w-56 ${now ? "text-coral" : "text-cream/40"}`} />
                <p className="mt-6 max-w-xl font-display text-2xl leading-snug text-cream/90" style={{ fontVariationSettings: '"SOFT" 100' }}>
                  {c.vibe}
                </p>

                <h3 className="kicker mt-12 text-coral">In the box</h3>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {c.items.map((it, i) => (
                    <li key={it.maker}>
                      <Reveal delay={i * 0.06} className="glass group flex h-full gap-4 rounded-2xl p-5 transition-colors hover:bg-cream/10">
                        <div className="grid size-14 flex-none place-items-center rounded-xl bg-navy p-2 ring-1 ring-cream/10">
                          <Pixel name={catIcon[it.category]} className="size-full transition-transform duration-500 group-hover:scale-110" />
                        </div>
                        <div>
                          <p className="font-mono text-[10px] tracking-[0.18em] text-cream-dim uppercase">{it.category}</p>
                          <p className="mt-1 font-display text-xl">{it.maker}</p>
                          <p className="text-sm text-coral">{it.product}</p>
                          <p className="mt-2 text-sm text-cream-dim">{it.story}</p>
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 grid gap-4 md:grid-cols-[1fr_auto] md:items-start">
                  <div className="rounded-2xl border border-dashed border-cream/25 p-5">
                    <p className="kicker text-coral">Guide card</p>
                    <p className="mt-2 text-cream-dim">{c.guide}</p>
                  </div>
                  <pre className="ascii paper hidden rounded-xl p-4 text-[10px] leading-[1.35] xl:block" aria-hidden>
                    {AsciiSlip({ city: `${c.name}, ${c.abbr} · box ${pad2(c.box)}`, rows: c.items.map((it) => [it.maker, it.category.split(" ")[0]] as [string, string]), width: 38 })}
                  </pre>
                </div>

                {now && (
                  <Link href="/signup" className="btn btn-coral mt-10">
                    Get the {c.name} box <span aria-hidden>→</span>
                  </Link>
                )}
              </div>
            </div>
          </section>
        )
      })}

      <CtaBand title="Catch the next stop." lead="Chicago is up next. Reserve your box and the lakefront comes to you." />
    </>
  )
}

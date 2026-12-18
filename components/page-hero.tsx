import { MaskHeading, Reveal } from "@/components/fx/reveal"
import { Scramble } from "@/components/fx/effects"

export function PageHero({
  kicker,
  title,
  lead,
  children,
  art,
  className,
}: {
  kicker: string
  title: React.ReactNode[]
  lead?: string
  children?: React.ReactNode
  art?: React.ReactNode
  className?: string
}) {
  return (
    <section className={`relative overflow-hidden pb-16 pt-36 md:pb-24 md:pt-44 ${className ?? ""}`}>
      {art}
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <p className="kicker text-coral">
          <Scramble text={kicker} />
        </p>
        <MaskHeading as="h1" lines={title} className="display mt-5 max-w-4xl text-[clamp(3rem,8vw,7rem)]" />
        {lead && (
          <Reveal delay={0.25}>
            <p className="mt-7 max-w-xl text-lg text-cream-dim md:text-xl">{lead}</p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  )
}

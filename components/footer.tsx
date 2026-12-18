import Link from "next/link"

import { cities, nav } from "@/lib/data"

const postmark = String.raw`
     .-~~~~~~~-.
   .'  MARLOWBY  '.
  /   * POSTED *   \
 |  ~~~~~~~~~~~~~~  |
 |  ~~~ BOX 07 ~~~  |
 |  ~~~~~~~~~~~~~~  |
  \   AUSTIN · TX  /
   '.           .'
     '-~~~~~~~-'`

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-cream/10 bg-navy-deep">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.3fr_1fr_1fr_auto] md:px-8">
        <div>
          <p className="font-display text-5xl" style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1' }}>
            Marlowby<span className="text-coral">.</span>
          </p>
          <p className="mt-4 max-w-xs text-cream-dim">
            A different U.S. city in a box every month, packed by hand with things made by small shops.
          </p>
        </div>
        <div>
          <p className="kicker text-coral">Explore</p>
          <ul className="mt-4 grid gap-2">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="link-under text-cream/85 hover:text-cream">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/signup" className="link-under text-cream/85 hover:text-cream">
                Sign up
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="kicker text-coral">The route</p>
          <ul className="mt-4 grid gap-2 font-mono text-sm text-cream/85">
            {cities.map((c) => (
              <li key={c.id}>
                <Link href={`/cities#${c.id}`} className="hover:text-cream">
                  {String(c.box).padStart(2, "0")} · {c.name}, {c.abbr}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <pre className="ascii hidden text-[11px] leading-[1.2] text-cream/40 lg:block" aria-hidden>
          {postmark}
        </pre>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-6 font-mono text-xs text-cream/60 md:px-8">
          <span>© 2027 Marlowby</span>
          <span>All makers shown are fictional placeholders for this preview.</span>
          <span className="pixel text-coral">THIS SIDE UP ↑</span>
        </div>
      </div>
    </footer>
  )
}

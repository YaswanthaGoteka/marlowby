import Link from "next/link"

import { Pixel } from "@/components/art/pixel"
import { ShakeOnView } from "@/components/fx/effects"

const stamp = String.raw`
 ____  _____ _____ _   _ ____  _   _
|  _ \| ____|_   _| | | |  _ \| \ | |
| |_) |  _|   | | | | | | |_) |  \| |
|  _ <| |___  | | | |_| |  _ <| |\  |
|_| \_\_____| |_|  \___/|_| \_\_| \_|
        T O    S E N D E R`

export default function NotFound() {
  return (
    <section className="crt relative grid min-h-[100svh] place-items-center overflow-hidden px-5 pb-20 pt-32">
      <div className="text-center">
        <ShakeOnView className="inline-block">
          <div className="mx-auto w-fit -rotate-3 rounded-2xl border-4 border-coral p-5 sm:p-7">
            <pre className="ascii text-left text-[7px] leading-[1.1] text-coral sm:text-[11px] md:text-sm" aria-hidden>
              {stamp}
            </pre>
          </div>
        </ShakeOnView>
        <p className="pixel mt-10 text-sm text-cream-dim">ERR 404 · ADDRESS UNKNOWN</p>
        <h1 className="display mt-4 text-[clamp(2.6rem,6vw,5rem)]">We could not find that page.</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-cream-dim">It may have moved, or the address may have a typo.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-coral">
            Back to the homepage
          </Link>
          <Link href="/cities" className="btn btn-ghost">
            Browse the cities
          </Link>
        </div>
        <div className="mx-auto mt-12 size-12 opacity-80">
          <Pixel name="cross" className="size-full" />
        </div>
      </div>
    </section>
  )
}

"use client"

import { AnimatePresence, motion } from "motion/react"
import { useMemo, useState } from "react"

import { Pixel, PixelSwap, type SpriteName } from "@/components/art/pixel"
import { ShakeOnView } from "@/components/fx/effects"
import { cities, type Category } from "@/lib/data"

const catIcon: Record<Category, SpriteName> = { "Food and drink": "coffee", Home: "candle", "Art and print": "postcard" }
const cats: ("All" | Category)[] = ["All", "Food and drink", "Home", "Art and print"]

const makers = cities.flatMap((c) => c.items.map((it) => ({ ...it, city: c.name, abbr: c.abbr, box: c.box, cityId: c.id })))

export function MakerDirectory() {
  const [q, setQ] = useState("")
  const [cat, setCat] = useState<(typeof cats)[number]>("All")

  const list = useMemo(() => {
    const term = q.trim().toLowerCase()
    return makers.filter(
      (m) =>
        (cat === "All" || m.category === cat) &&
        (!term || [m.maker, m.product, m.city, m.category, m.story].some((s) => s.toLowerCase().includes(term))),
    )
  }, [q, cat])

  return (
    <div>
      <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
        <label className="glass flex items-center gap-3 rounded-full px-5 py-2">
          <span className="sr-only">Search makers</span>
          <span className="grid size-7 place-items-center" aria-hidden>
            <PixelSwap name={q ? "spark" : "pin"} className="size-6" />
          </span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Try coffee, Chicago, or print"
            autoComplete="off"
            className="w-full bg-transparent py-2.5 text-lg text-cream placeholder:text-cream/45 focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
          />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={`relative rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${cat === c ? "text-navy" : "text-cream/80 hover:text-cream"}`}
            >
              {cat === c && <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-cream" transition={{ type: "spring", bounce: 0.2 }} />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="pixel mt-8 text-xs text-cream-dim" aria-live="polite">
        {`> ${String(list.length).padStart(2, "0")} MAKER${list.length === 1 ? "" : "S"} FOUND`}
      </p>

      <motion.ul layout className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((m) => (
            <motion.li
              layout
              key={m.maker}
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              className="paper group relative overflow-hidden rounded-2xl p-6"
            >
              <div className="flex items-start justify-between">
                <div className="grid size-14 place-items-center rounded-xl bg-navy p-2">
                  <Pixel name={catIcon[m.category]} className="size-full transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
                </div>
                <span className="font-mono text-[10px] tracking-[0.18em] text-navy/60 uppercase">
                  Box {String(m.box).padStart(2, "0")} · {m.abbr}
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl">{m.maker}</h3>
              <p className="text-sm font-semibold text-coral-deep">
                {m.product} · {m.city}
              </p>
              <p className="mt-3 text-navy/75">{m.story}</p>
              <span className="foil absolute -right-10 -top-10 size-24 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-70" aria-hidden />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {list.length === 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <ShakeOnView key={q + cat} className="crt mx-auto mt-4 max-w-xl rounded-3xl border border-coral/40 p-8 text-center">
              <div className="mx-auto size-16">
                <Pixel name="cross" className="size-full" />
              </div>
              <pre className="ascii mt-5 text-xs text-coral sm:text-sm">{`ERR 404 · NO MAKER MATCHES "${q.slice(0, 18)}"`}</pre>
              <p className="mt-3 text-cream-dim">Try a city, a product, or clear the filter.</p>
              <button
                type="button"
                className="btn btn-ghost mt-6"
                onClick={() => {
                  setQ("")
                  setCat("All")
                }}
              >
                Clear search
              </button>
            </ShakeOnView>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

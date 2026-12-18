"use client"

import { AnimatePresence, motion } from "motion/react"
import { useState } from "react"

import { faqs } from "@/lib/data"

/** Accordion with an icon swap (+ ↔ –) on each row. */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <ul className="divide-y divide-cream/12 border-y border-cream/12">
      {faqs.map((f, i) => {
        const on = open === i
        return (
          <li key={f.q}>
            <h3>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-xl tracking-tight sm:text-2xl"
                aria-expanded={on}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(on ? null : i)}
              >
                {f.q}
                <span className={`relative grid size-10 flex-none place-items-center rounded-full border transition-colors duration-300 ${on ? "border-coral bg-coral text-navy" : "border-cream/25"}`}>
                  <motion.span className="absolute h-0.5 w-4 rounded bg-current" />
                  <motion.span className="absolute h-0.5 w-4 rounded bg-current" animate={{ rotate: on ? 0 : 90 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  id={`faq-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-7 text-lg text-cream-dim">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}

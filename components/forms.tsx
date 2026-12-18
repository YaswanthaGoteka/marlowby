"use client"

import { AnimatePresence, motion } from "motion/react"
import { useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"

import { Pixel, PixelSwap } from "@/components/art/pixel"
import { useShake } from "@/components/fx/effects"
import { plans } from "@/lib/data"

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

type Errors = Record<string, string>

function ErrorLine({ id, msg }: { id: string; msg?: string }) {
  return (
    <AnimatePresence initial={false}>
      {msg && (
        <motion.p
          id={id}
          role="alert"
          initial={{ opacity: 0, height: 0, y: -4 }}
          animate={{ opacity: 1, height: "auto", y: 0 }}
          exit={{ opacity: 0, height: 0 }}
          className="flex items-center gap-1.5 font-mono text-xs text-coral-deep"
        >
          <Pixel name="cross" className="size-3" /> {msg}
        </motion.p>
      )}
    </AnimatePresence>
  )
}

/* ======================================================================
   Home waitlist — a shipping label. ERROR STATE SHAKE on bad input.
   ====================================================================== */
export function WaitlistForm() {
  const router = useRouter()
  const { controls, shake } = useShake()
  const [errors, setErrors] = useState<Errors>({})
  const [sending, setSending] = useState(false)

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const email = String(fd.get("email") ?? "").trim()
    const next: Errors = {}
    if (!email) next.email = "ERR 400 — we need an address to send it to."
    else if (!EMAIL.test(email)) next.email = "ERR 422 — that email looks smudged. Check it?"
    setErrors(next)
    if (Object.keys(next).length) {
      shake()
      return
    }
    setSending(true)
    // Front-end preview only: no backend yet.
    setTimeout(() => router.push("/thanks"), 700)
  }

  return (
    <motion.form animate={controls} onSubmit={onSubmit} noValidate className="paper relative rounded-[22px] p-6 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)] sm:p-8">
      <div className="flex items-center justify-between border-b-2 border-dashed border-navy/25 pb-4">
        <span className="pixel text-xs">SHIPPING LABEL</span>
        <span className="font-mono text-[10px] tracking-widest text-navy/60">PRIORITY · BOX 07</span>
      </div>
      <div className="mt-5 grid gap-4">
        <label className="field">
          <span>Ship to (email)</span>
          <input
            className="input"
            type="email"
            name="email"
            placeholder="name@example.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "wl-email-err" : undefined}
          />
          <ErrorLine id="wl-email-err" msg={errors.email} />
        </label>
        <label className="field">
          <span>Plan</span>
          <select name="plan" className="input" defaultValue="Parcel">
            {plans.map((p) => (
              <option key={p.id} value={p.id}>
                {p.id} · ${p.price}/mo
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className="btn btn-coral mt-2 justify-center" disabled={sending}>
          <span className="grid size-5 place-items-center rounded bg-navy p-0.5">
            <PixelSwap name={sending ? "check" : "mail"} className="size-full" />
          </span>
          {sending ? "Label printed…" : "Reserve my box"}
        </button>
      </div>
      {/* barcode */}
      <div className="mt-6 flex h-10 items-end gap-[2px] opacity-80" aria-hidden>
        {Array.from({ length: 64 }).map((_, i) => (
          <span key={i} className="bg-navy" style={{ width: i % 5 === 0 ? 3 : i % 3 ? 1 : 2, height: i % 7 === 0 ? "100%" : "82%" }} />
        ))}
      </div>
    </motion.form>
  )
}

/* ======================================================================
   Sign-up form — plan tickets + shipping fields, with shake on errors.
   ====================================================================== */
export function SignupForm() {
  const router = useRouter()
  const params = useSearchParams()
  const initial = plans.find((p) => p.id === params.get("plan")?.replace(/[^A-Za-z]/g, ""))?.id ?? "Parcel"
  const [plan, setPlan] = useState<string>(initial)
  const [errors, setErrors] = useState<Errors>({})
  const [sending, setSending] = useState(false)
  const { controls, shake } = useShake()

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const name = String(fd.get("name") ?? "").trim()
    const email = String(fd.get("email") ?? "").trim()
    const zip = String(fd.get("zip") ?? "").trim()
    const next: Errors = {}
    if (name.length < 2) next.name = "Who is this box for? Add a name."
    if (!EMAIL.test(email)) next.email = email ? "That email looks smudged. Check it?" : "We need an email for tracking updates."
    if (!/^\d{5}$/.test(zip)) next.zip = "ZIP codes are 5 digits, like 78701."
    setErrors(next)
    if (Object.keys(next).length) {
      shake()
      const first = e.currentTarget.querySelector<HTMLInputElement>(`[name="${Object.keys(next)[0]}"]`)
      first?.focus()
      return
    }
    setSending(true)
    setTimeout(() => router.push("/thanks"), 800)
  }

  const errCount = Object.keys(errors).length

  return (
    <motion.form animate={controls} onSubmit={onSubmit} noValidate className="paper relative overflow-hidden rounded-[28px] p-6 shadow-[0_50px_100px_-50px_rgba(0,0,0,0.8)] sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-dashed border-navy/25 pb-5">
        <span className="pixel text-sm">SHIPPING LABEL · FORM M-07</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={errCount ? "err" : "ok"}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className={`flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] ${errCount ? "bg-coral/15 text-coral-deep" : "bg-navy/5 text-navy/70"}`}
          >
            <span className="grid size-4 place-items-center rounded-sm bg-navy p-0.5">
              <PixelSwap name={errCount ? "cross" : "check"} className="size-full" />
            </span>
            {errCount ? `${errCount} field${errCount > 1 ? "s" : ""} need${errCount > 1 ? "" : "s"} a look` : "All set to print"}
          </motion.span>
        </AnimatePresence>
      </div>

      <fieldset className="mt-7">
        <legend className="field">
          <span>Choose your plan</span>
        </legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {plans.map((p) => {
            const on = plan === p.id
            return (
              <label
                key={p.id}
                className={`holo relative cursor-pointer overflow-hidden rounded-2xl border-2 p-4 transition-all duration-300 ${
                  on ? "border-navy bg-navy text-cream shadow-lg" : "border-navy/15 hover:border-navy/40"
                }`}
              >
                <input type="radio" name="plan" value={p.id} checked={on} onChange={() => setPlan(p.id)} className="sr-only" />
                <span className="flex items-center justify-between">
                  <strong className="font-display text-2xl font-medium">{p.id}</strong>
                  <span className={`grid size-5 place-items-center rounded-full border-2 ${on ? "border-coral bg-coral" : "border-navy/30"}`}>
                    {on && <span className="size-1.5 rounded-full bg-navy" />}
                  </span>
                </span>
                <span className="mt-1 block font-display text-3xl">${p.price}</span>
                <span className={`mt-1 block text-sm ${on ? "text-cream-dim" : "text-navy/70"}`}>{p.items}</span>
                {on && <span className="holo-layer" style={{ ["--holo" as string]: 0.35 }} aria-hidden />}
              </label>
            )
          })}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="field sm:col-span-2">
          <span>Full name</span>
          <input className="input" type="text" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "su-name" : undefined} />
          <ErrorLine id="su-name" msg={errors.name} />
        </label>
        <label className="field">
          <span>Email</span>
          <input className="input" type="email" name="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "su-email" : undefined} />
          <ErrorLine id="su-email" msg={errors.email} />
        </label>
        <label className="field">
          <span>ZIP code</span>
          <input
            className="input font-mono tracking-[0.3em]"
            type="text"
            name="zip"
            inputMode="numeric"
            maxLength={5}
            autoComplete="postal-code"
            placeholder="00000"
            aria-invalid={!!errors.zip}
            aria-describedby={errors.zip ? "su-zip" : undefined}
          />
          <ErrorLine id="su-zip" msg={errors.zip} />
        </label>
        <label className="field sm:col-span-2">
          <span>Allergies or dietary notes (optional)</span>
          <textarea className="input min-h-24" name="dietary" />
        </label>
        <label className="flex items-center gap-3 text-sm sm:col-span-2">
          <input type="checkbox" name="gift" value="yes" className="size-5 accent-[#ff6b5b]" />
          This box is a gift (leave prices off the slip)
        </label>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-navy/25 pt-6">
        <p className="font-mono text-xs text-navy/60">Your first box ships when we launch. No charge today.</p>
        <button type="submit" className="btn btn-coral" disabled={sending}>
          <span className="grid size-5 place-items-center rounded bg-navy p-0.5">
            <PixelSwap name={sending ? "check" : "box"} className="size-full" />
          </span>
          {sending ? "Printing label…" : `Reserve my ${plan}`}
        </button>
      </div>
    </motion.form>
  )
}

/* ======================================================================
   Maker suggestion form (makers page)
   ====================================================================== */
export function SuggestForm() {
  const { controls, shake } = useShake()
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const next: Errors = {}
    if (!String(fd.get("business") ?? "").trim()) next.business = "Which business should we meet?"
    if (!String(fd.get("location") ?? "").trim()) next.location = "Where do we find them?"
    if (!EMAIL.test(String(fd.get("email") ?? "").trim())) next.email = "Add an email so we can say thanks."
    setErrors(next)
    if (Object.keys(next).length) return void shake()
    setSent(true)
  }

  return (
    <motion.form animate={controls} onSubmit={onSubmit} noValidate className="paper grid gap-4 rounded-[22px] p-6 sm:p-8">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div key="ok" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="grid place-items-center gap-4 py-10 text-center">
            <div className="size-20 rounded-xl bg-navy p-3">
              <PixelSwap name="heart" className="size-full" />
            </div>
            <p className="font-display text-2xl">Thank you. We will go say hello.</p>
          </motion.div>
        ) : (
          <motion.div key="form" exit={{ opacity: 0, y: -10 }} className="grid gap-4">
            {(
              [
                ["business", "Business name", "text"],
                ["location", "City and state", "text"],
                ["email", "Your email", "email"],
              ] as const
            ).map(([n, l, t]) => (
              <label key={n} className="field">
                <span>{l}</span>
                <input className="input" name={n} type={t} aria-invalid={!!errors[n]} aria-describedby={errors[n] ? `sg-${n}` : undefined} />
                <ErrorLine id={`sg-${n}`} msg={errors[n]} />
              </label>
            ))}
            <button type="submit" className="btn btn-coral mt-2 justify-center">
              Send suggestion
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.form>
  )
}

"use client"

import { AnimatePresence, motion } from "motion/react"

/* 12×12 pixel sprites.  C cream · R coral · K navy · L navy-lift  ("." = empty) */
export const sprites = {
  box: [
    "C..........C",
    ".C........C.",
    "..CCCCCCCC..",
    ".CCCCRRCCCC.",
    ".CLLLRRLLLC.",
    ".CLLLRRLLLC.",
    ".CLLLRRLLLC.",
    ".CLCLRRLLLC.",
    ".CLLLRRLCLC.",
    ".CLLLRRLLLC.",
    ".CCCCCCCCCC.",
    "............",
  ],
  pin: [
    "...CCCCCC...",
    "..CRRRRRRC..",
    ".CRRRCCRRRC.",
    ".CRRCKKCRRC.",
    ".CRRCKKCRRC.",
    ".CRRRCCRRRC.",
    "..CRRRRRRC..",
    "...CRRRRC...",
    "....CRRC....",
    ".....CC.....",
    "...LLLLLL...",
    "............",
  ],
  map: [
    "............",
    "CCCCLLLLCCCC",
    "CRCCLLLLCCCC",
    "CCRCLLLLCCRC",
    "CCCRLLLLCRCC",
    "CCCCRLLRRCCC",
    "CCCCLRRLCCCC",
    "CCCCLLLLCCCC",
    "CRCCLLLLCCCC",
    "CCCCLLLLCCCC",
    "............",
    "............",
  ],
  coffee: [
    "..CCCCCCCC..",
    "..CLCLCLCC..",
    "..CCCCCCCC..",
    ".CCCCCCCCCC.",
    ".CCCRRRRCCC.",
    ".CCRKKKKRCC.",
    ".CCRKCCKRCC.",
    ".CCRKKKKRCC.",
    ".CCCRRRRCCC.",
    ".CCCCCCCCCC.",
    ".CLLLLLLLLC.",
    "............",
  ],
  candle: [
    ".....R......",
    "....RRR.....",
    "....RCR.....",
    ".....C......",
    "..CCCCCCCC..",
    "..CLLLLLLC..",
    "..CCCCCCCC..",
    "..CRRRRRRC..",
    "..CCCCCCCC..",
    "..CCCCCCCC..",
    "..CLLLLLLC..",
    "............",
  ],
  postcard: [
    "............",
    "CCCCCCCCCCCC",
    "CLLLLLCCRRRC",
    "CLKKKLCCRCRC",
    "CLKKKLCCRRRC",
    "CLLLLLCCCCCC",
    "CCCCCCCLLLLC",
    "CLLLLCCCCCCC",
    "CCCCCCCLLLLC",
    "CCCCCCCCCCCC",
    "............",
    "............",
  ],
  pepper: [
    ".....KK.....",
    ".....RR.....",
    ".....CC.....",
    "....CCCC....",
    "...CRRRRC...",
    "...CRRRRC...",
    "...CCCCCC...",
    "...CRKKRC...",
    "...CRKKRC...",
    "...CCCCCC...",
    "...CRRRRC...",
    "....CCCC....",
  ],
  cassette: [
    "............",
    "CCCCCCCCCCCC",
    "CRRRRRRRRRRC",
    "CCCCCCCCCCCC",
    "CCKKCCCCKKCC",
    "CKCCKLLKCCKC",
    "CKCCKLLKCCKC",
    "CCKKCCCCKKCC",
    "CCCCCCCCCCCC",
    "CCLLLLLLLLCC",
    "CCCCCCCCCCCC",
    "............",
  ],
  heart: [
    "............",
    "..RR....RR..",
    ".RRRR..RRRR.",
    "RRCRRRRRRRRR",
    "RCRRRRRRRRRR",
    "RRRRRRRRRRRR",
    ".RRRRRRRRRR.",
    "..RRRRRRRR..",
    "...RRRRRR...",
    "....RRRR....",
    ".....RR.....",
    "............",
  ],
  mail: [
    "............",
    "CCCCCCCCCCCC",
    "CRCCCCCCCCRC",
    "CCRCCCCCCRCC",
    "CCCRCCCCRCCC",
    "CCCCRCCRCCCC",
    "CCCCCRRCCCCC",
    "CCCCCCCCCCCC",
    "CCCCCCCCCCCC",
    "CCCCCCCCCCCC",
    "............",
    "............",
  ],
  check: [
    "............",
    "..........C.",
    ".........CC.",
    "........CC..",
    ".......CC...",
    "C.....CC....",
    "CC...CC.....",
    ".CC.CC......",
    "..CCC.......",
    "...C........",
    "............",
    "............",
  ],
  cross: [
    "RR........RR",
    "RRR......RRR",
    ".RRR....RRR.",
    "..RRR..RRR..",
    "...RRRRRR...",
    "....RRRR....",
    "....RRRR....",
    "...RRRRRR...",
    "..RRR..RRR..",
    ".RRR....RRR.",
    "RRR......RRR",
    "RR........RR",
  ],
  spark: [
    ".....C......",
    ".....C......",
    "....CCC.....",
    "....CRC.....",
    "CCCCRRRCCCC.",
    "....CRC.....",
    "....CCC.....",
    ".....C......",
    ".....C......",
    "............",
    "............",
    "............",
  ],
} as const

export type SpriteName = keyof typeof sprites

const fills: Record<string, string> = {
  C: "var(--cream)",
  R: "var(--coral)",
  K: "var(--navy)",
  L: "var(--navy-lift)",
}

function cells(name: SpriteName) {
  const out: { x: number; y: number; c: string }[] = []
  sprites[name].forEach((row, y) => {
    for (let x = 0; x < 12; x++) {
      const ch = row[x]
      if (ch && ch !== ".") out.push({ x, y, c: fills[ch] })
    }
  })
  return out
}

export function Pixel({
  name,
  className,
  title,
}: {
  name: SpriteName
  className?: string
  title?: string
}) {
  return (
    <svg
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      {cells(name).map((p) => (
        <rect key={`${p.x}-${p.y}`} x={p.x} y={p.y} width={1.02} height={1.02} fill={p.c} />
      ))}
    </svg>
  )
}

/** pseudo-random but stable order for the dissolve */
const h = (x: number, y: number) => ((x * 73856093) ^ (y * 19349663)) % 97 / 97

/** ICON SWAP — pixels dissolve out and the next sprite assembles in. */
export function PixelSwap({ name, className, title }: { name: SpriteName; className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 12 12" shapeRendering="crispEdges" className={className} role="img" aria-label={title ?? name}>
      <AnimatePresence initial={false}>
        <motion.g key={name}>
          {cells(name).map((p) => {
            const d = Math.abs(h(p.x + 3, p.y + 5))
            return (
              <motion.rect
                key={`${p.x}-${p.y}`}
                x={p.x}
                y={p.y}
                width={1.02}
                height={1.02}
                fill={p.c}
                initial={{ scale: 0, opacity: 0, rotate: 90 }}
                animate={{ scale: 1, opacity: 1, rotate: 0, transition: { delay: 0.18 + d * 0.45, duration: 0.28 } }}
                exit={{ scale: 0, opacity: 0, transition: { delay: d * 0.25, duration: 0.18 } }}
              />
            )
          })}
        </motion.g>
      </AnimatePresence>
    </svg>
  )
}

/* Procedural botanical engravings. Every plant is built from leaf / petal primitives
   placed along bezier stems, then emitted as a few compound SVG paths:
   - line: engraved outline + veins (stroked, drawn on scroll)
   - wash: hand-tinted fills (low opacity)
   - dots: stipple marks                                             */
import type { PlantKind } from "./data"
import { r, rng } from "./rng"

type Pt = [number, number]
export type Plant = { line: string[]; wash: { d: string; tone: "navy" | "coral" | "paper" }[]; dots: Pt[] }

const P = (p: Pt) => `${r(p[0])},${r(p[1])}`

function quad(a: Pt, c: Pt, b: Pt, t: number): Pt {
  const u = 1 - t
  return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]
}
function quadAngle(a: Pt, c: Pt, b: Pt, t: number) {
  const dx = 2 * (1 - t) * (c[0] - a[0]) + 2 * t * (b[0] - c[0])
  const dy = 2 * (1 - t) * (c[1] - a[1]) + 2 * t * (b[1] - c[1])
  return Math.atan2(dy, dx)
}

/** Closed leaf/petal outline from base along angle. */
function leaf(base: Pt, ang: number, len: number, w: number, bend = 0, tipRound = 0): string {
  const dx = Math.cos(ang), dy = Math.sin(ang)
  const nx = -dy, ny = dx
  const at = (t: number, side: number, k: number): Pt => [
    base[0] + dx * len * t + nx * (w * k * side + bend),
    base[1] + dy * len * t + ny * (w * k * side + bend),
  ]
  const tip: Pt = [base[0] + dx * len + nx * bend * 0.6, base[1] + dy * len + ny * bend * 0.6]
  const tr = 0.8 + tipRound * 0.2
  return `M${P(base)}C${P(at(0.22, 1, 1))} ${P(at(0.78, 1, tr))} ${P(tip)}C${P(at(0.78, -1, tr))} ${P(at(0.22, -1, 1))} ${P(base)}Z`
}

/** Midrib + paired veins for a leaf (open strokes). */
function veins(base: Pt, ang: number, len: number, w: number, bend = 0, n = 5, reach = 0.75): string {
  const dx = Math.cos(ang), dy = Math.sin(ang)
  const nx = -dy, ny = dx
  const mid = (t: number): Pt => {
    const b = bend * 4 * t * (1 - t)
    return [base[0] + dx * len * t + nx * b, base[1] + dy * len * t + ny * b]
  }
  let d = `M${P(base)}Q${P(mid(0.5))} ${P(mid(0.96))}`
  for (let i = 1; i <= n; i++) {
    const t = i / (n + 1)
    const m = mid(t * 0.92)
    const spread = w * reach * Math.sin(Math.PI * Math.min(1, t * 1.1))
    for (const s of [1, -1]) {
      const e: Pt = [m[0] + dx * len * 0.11 + nx * spread * s, m[1] + dy * len * 0.11 + ny * spread * s]
      d += `M${P(m)}L${P(e)}`
    }
  }
  return d
}

function stemPath(a: Pt, c: Pt, b: Pt) {
  return `M${P(a)}Q${P(c)} ${P(b)}`
}

/* ---------------------------------------------------------------- fern */
function fern(): Plant {
  const a: Pt = [205, 600], c: Pt = [150, 330], b: Pt = [232, 70]
  let fronds = ""
  let lets = ""
  let rib = ""
  const N = 24
  for (let i = 1; i <= N; i++) {
    const t = i / (N + 1)
    const p = quad(a, c, b, t)
    const sa = quadAngle(a, c, b, t)
    const len = 150 * Math.pow(Math.sin(Math.PI * Math.min(1, (1 - t) * 1.08 + 0.06)), 0.9) * (t < 0.1 ? 0.55 + t * 4.5 : 1)
    for (const side of [1, -1]) {
      const pa = sa + side * (1.12 - 0.3 * t)
      const end: Pt = [p[0] + Math.cos(pa) * len, p[1] + Math.sin(pa) * len]
      const ctrl: Pt = [p[0] + Math.cos(pa - side * 0.18) * len * 0.55, p[1] + Math.sin(pa - side * 0.18) * len * 0.55]
      rib += `M${P(p)}Q${P(ctrl)} ${P(end)}`
      const m = Math.max(3, Math.floor(len / 10))
      for (let j = 1; j < m; j++) {
        const s = j / m
        const q = quad(p, ctrl, end, s)
        const qa = quadAngle(p, ctrl, end, s)
        const ll = 15 * (1 - s * 0.72) * (0.6 + 0.4 * Math.sin(Math.PI * (1 - t)))
        const ww = ll * 0.32
        lets += leaf(q, qa - side * 0.95, ll, ww, side * 1.2)
        if (j % 2 === 0) lets += leaf(q, qa + side * 0.8, ll * 0.7, ww * 0.85, -side)
      }
    }
  }
  fronds = stemPath(a, c, b)
  // fiddlehead curl at the base
  const curl = `M196,598C170,590 160,560 178,548C192,540 204,552 196,562C190,569 182,563 186,557`
  return {
    line: [fronds + curl, rib, lets],
    wash: [{ d: lets, tone: "navy" }],
    dots: [],
  }
}

/* ---------------------------------------------------------- bluebonnet */
function bluebonnet(): Plant {
  const a: Pt = [205, 610], c: Pt = [188, 400], b: Pt = [210, 70]
  const rnd = rng(7)
  let line = stemPath(a, c, b)
  let lv = ""
  let lvVeins = ""
  // basal palmate leaves
  const nodes = [0.06, 0.16, 0.27, 0.38]
  nodes.forEach((t, i) => {
    const p = quad(a, c, b, t)
    const side = i % 2 ? 1 : -1
    const pet = side * (0.7 + 0.15 * i)
    const pAng = -Math.PI / 2 + pet
    const pl = 52 - i * 6
    const end: Pt = [p[0] + Math.cos(pAng) * pl, p[1] + Math.sin(pAng) * pl]
    line += `M${P(p)}L${P(end)}`
    for (let k = 0; k < 5; k++) {
      const fan = pAng + (k - 2) * 0.42
      const L = 48 - Math.abs(k - 2) * 7 - i * 4
      lv += leaf(end, fan, L, 6.5, 0, 0.3)
      lvVeins += veins(end, fan, L, 6.5, 0, 0)
    }
  })
  // raceme of pea flowers
  let fl = ""
  let flVeins = ""
  let tips = ""
  const R = 15
  for (let i = 0; i < R; i++) {
    const t = 0.5 + (i / R) * 0.48
    const p = quad(a, c, b, t)
    const sz = 19 * (1 - (i / R) * 0.62)
    const per = i < R - 4 ? 3 : 2
    for (let k = 0; k < per; k++) {
      const ang = -Math.PI / 2 + (k - (per - 1) / 2) * 1.25 + (rnd() - 0.5) * 0.3 + (i % 2 ? 0.25 : -0.25)
      const off: Pt = [p[0] + Math.cos(ang) * sz * 0.35, p[1] + Math.sin(ang) * sz * 0.2]
      // banner petal (wide, round) + keel
      const petal = leaf(off, ang, sz, sz * 0.62, 0, 1)
      const keel = leaf(off, ang + 0.9 * Math.sign(Math.cos(ang) || 1), sz * 0.6, sz * 0.25, 1)
      if (i >= R - 4) tips += petal
      else fl += petal
      fl += keel
      flVeins += `M${P(off)}L${P([off[0] + Math.cos(ang) * sz * 0.55, off[1] + Math.sin(ang) * sz * 0.55])}`
    }
  }
  return {
    line: [line, lv + lvVeins, fl + tips + flVeins],
    wash: [
      { d: lv, tone: "navy" },
      { d: fl, tone: "navy" },
      { d: tips, tone: "paper" },
    ],
    dots: [],
  }
}

/* ---------------------------------------------------------- coneflower */
function coneflower(): Plant {
  const a: Pt = [200, 615], c: Pt = [232, 420], b: Pt = [212, 215]
  let line = stemPath(a, c, b)
  let lv = ""
  let lvV = ""
  ;[0.12, 0.3, 0.5, 0.66].forEach((t, i) => {
    const p = quad(a, c, b, t)
    const side = i % 2 ? 1 : -1
    const ang = -Math.PI / 2 + side * (0.75 - i * 0.08)
    const L = 120 - i * 14
    lv += leaf(p, ang, L, 15, side * 8)
    lvV += veins(p, ang, L, 15, side * 8, 6, 0.8)
  })
  const cx = 212, cy = 200
  let pet = ""
  let petV = ""
  const n = 14
  for (let i = 0; i < n; i++) {
    const ang = (-0.18 + (i / (n - 1)) * 1.36) * Math.PI // hangs down, wraps round the cone
    const base: Pt = [cx + Math.cos(ang) * 26, cy + 8 + Math.sin(ang) * 10]
    const droop = ang + (Math.cos(ang) > 0 ? 0.35 : -0.35)
    const L = 92 - Math.abs(Math.cos(ang)) * 18
    pet += leaf(base, droop, L, 10.5, (i % 2 ? 3 : -3), 0.6)
    petV += veins(base, droop, L, 10.5, (i % 2 ? 3 : -3), 3, 0.35)
  }
  // dome cone
  const dome = `M${cx - 34},${cy + 10}C${cx - 34},${cy - 40} ${cx + 34},${cy - 40} ${cx + 34},${cy + 10}C${cx + 18},${cy + 18} ${cx - 18},${cy + 18} ${cx - 34},${cy + 10}Z`
  line += dome
  const dots: Pt[] = []
  const rnd = rng(11)
  for (let y = cy - 26; y < cy + 12; y += 4.2) {
    for (let x = cx - 32; x < cx + 32; x += 4.2) {
      const nx = (x - cx) / 34
      const top = cy + 10 - 36 * Math.sqrt(Math.max(0, 1 - nx * nx))
      if (y > top + 2 && y < cy + 12 - Math.abs(nx) * 4) dots.push([r(x + (rnd() - 0.5) * 2), r(y + (rnd() - 0.5) * 2)])
    }
  }
  return {
    line: [line, lv + lvV, pet + petV],
    wash: [
      { d: lv, tone: "navy" },
      { d: pet, tone: "coral" },
    ],
    dots,
  }
}

/* ------------------------------------------------------------ magnolia */
function magnolia(): Plant {
  const a: Pt = [110, 620], c: Pt = [120, 430], b: Pt = [232, 300]
  let line = stemPath(a, c, b) + stemPath([116, 621], [128, 432], [236, 304])
  let lv = ""
  let lvV = ""
  const leaves: [number, number, number, number][] = [
    [0.22, -2.55, 150, 1],
    [0.36, -0.35, 160, -1],
    [0.55, -2.2, 140, 1],
    [0.7, 0.15, 135, -1],
    [0.84, -1.0, 120, 1],
  ]
  leaves.forEach(([t, ang, L, s]) => {
    const p = quad(a, c, b, t)
    lv += leaf(p, ang, L, 34, s * 10, 0.4)
    lvV += veins(p, ang, L, 34, s * 10, 8, 0.9)
  })
  const cx = 238, cy = 258
  let back = ""
  let front = ""
  let pv = ""
  const petals: [number, number, number, boolean][] = [
    [-2.55, 112, 50, false],
    [-0.6, 112, 50, false],
    [-1.6, 120, 46, false],
    [-2.2, 104, 44, true],
    [-1.0, 104, 44, true],
    [-1.6, 84, 40, true],
  ]
  petals.forEach(([ang, L, w, f]) => {
    const base: Pt = [cx, cy]
    const d = leaf(base, ang, L, w, 0, 1)
    if (f) front += d
    else back += d
    pv += veins(base, ang, L, w, 0, 4, 0.4)
  })
  // stamen cone
  const cone = `M${cx - 9},${cy - 4}C${cx - 10},${cy - 46} ${cx + 10},${cy - 46} ${cx + 9},${cy - 4}Z`
  let hatch = ""
  for (let y = cy - 38; y < cy - 4; y += 4) hatch += `M${cx - 7},${y}L${cx + 7},${y + 3}`
  line += cone + hatch
  return {
    line: [line, lv + lvV, back + front + pv],
    wash: [
      { d: lv, tone: "navy" },
      { d: back, tone: "paper" },
      { d: front, tone: "paper" },
    ],
    dots: [],
  }
}

const cache = new Map<PlantKind, Plant>()
export function plant(kind: PlantKind): Plant {
  if (!cache.has(kind)) {
    const fn = { fern, bluebonnet, coneflower, magnolia }[kind]
    cache.set(kind, fn())
  }
  return cache.get(kind)!
}

/** Small seeded PRNG so generated art is identical on server and client. */
export function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Round for SVG path strings (keeps SSR + browser output identical). */
export const r = (n: number) => Math.round(n * 10) / 10

export function cleanId(id: string) {
  return id.replace(/[^a-zA-Z0-9_-]/g, "")
}

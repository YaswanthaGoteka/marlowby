/** Fixed-width packing slip rendered as plain ASCII. */
export function AsciiSlip({ city, rows, width = 40 }: { city: string; rows: [string, string][]; width?: number }) {
  const line = "+" + "-".repeat(width - 2) + "+"
  const pad = (s: string) => "| " + s.padEnd(width - 4).slice(0, width - 4) + " |"
  const row = ([a, b]: [string, string]) => {
    const dots = Math.max(2, width - 4 - a.length - b.length - 2)
    return pad(`${a} ${".".repeat(dots)} ${b}`)
  }
  const head = `MARLOWBY · PACKING SLIP`
  return [line, pad(head), pad(city.toUpperCase()), line, ...rows.map(row), line, pad("packed by hand · no filler"), line].join("\n")
}

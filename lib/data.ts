/* Marlowby sample content. All businesses are fictional placeholders (carried over from the MVP). */

export type Category = "Food and drink" | "Home" | "Art and print"
export type PlantKind = "fern" | "bluebonnet" | "coneflower" | "magnolia"

export type Item = { maker: string; product: string; category: Category; story: string }

export type City = {
  id: string
  name: string
  state: string
  abbr: string
  box: number
  status: "Previous box" | "This month" | "Up next" | "Coming soon"
  vibe: string
  guide: string
  plant: { kind: PlantKind; latin: string; common: string; plate: string }
  /** lon / lat, used by the ASCII route map */
  geo: [number, number]
  items: Item[]
}

export const cities: City[] = [
  {
    id: "portland",
    name: "Portland",
    state: "Oregon",
    abbr: "OR",
    box: 6,
    status: "Previous box",
    vibe: "Rainy mornings, packed bookshops, and the best cup of tea you will have all year.",
    guide: "The guide card sketches a slow day on foot, from a tea tasting to a late bookshop browse.",
    plant: { kind: "fern", latin: "Polystichum munitum", common: "Western sword fern", plate: "VI" },
    geo: [-122.7, 45.5],
    items: [
      { maker: "Fernhill Tea Works", product: "Loose-leaf tea tin", category: "Food and drink", story: "Blends tea in a converted garage and refills tins for returning customers." },
      { maker: "Rain Check Press", product: "Risograph zine", category: "Art and print", story: "Prints small runs of zines by local writers and illustrators." },
      { maker: "Loomhouse Felt", product: "Wool felt coasters", category: "Home", story: "Turns wool scraps into coasters that last for years." },
    ],
  },
  {
    id: "austin",
    name: "Austin",
    state: "Texas",
    abbr: "TX",
    box: 7,
    status: "This month",
    vibe: "Live music, breakfast tacos, and a lot of sun.",
    guide: "The guide card maps a walking route from a morning coffee stop to a late-night music venue.",
    plant: { kind: "bluebonnet", latin: "Lupinus texensis", common: "Texas bluebonnet", plate: "VII" },
    geo: [-97.7, 30.3],
    items: [
      { maker: "Sample Roastery", product: "Coffee, 12 oz", category: "Food and drink", story: "Roasts in small lots and prints the roast date on every bag." },
      { maker: "Example Candle Co.", product: "Soy candle", category: "Home", story: "Pours each candle by hand, with scents named after neighborhoods." },
      { maker: "Placeholder Print Shop", product: "Postcard set", category: "Art and print", story: "A two-person studio that prints local artists on recycled card." },
      { maker: "Sample Pepper Co.", product: "Hot sauce", category: "Food and drink", story: "Grows its own peppers and ferments them for weeks before bottling." },
    ],
  },
  {
    id: "chicago",
    name: "Chicago",
    state: "Illinois",
    abbr: "IL",
    box: 8,
    status: "Up next",
    vibe: "Deep-dish debates, lakefront bike rides, and blues on a weeknight.",
    guide: "The guide card traces a lakefront ride with a bakery stop at each end.",
    plant: { kind: "coneflower", latin: "Echinacea purpurea", common: "Prairie coneflower", plate: "VIII" },
    geo: [-87.6, 41.9],
    items: [
      { maker: "Lakeshore Crumb Bakery", product: "Butter shortbread tin", category: "Food and drink", story: "A neighborhood bakery that mills its own flour on Saturdays." },
      { maker: "Windy Row Print Lab", product: "Train line art print", category: "Art and print", story: "Screen prints the city's elevated lines in bold, simple color." },
      { maker: "Prairie Pickle Works", product: "Dill pickles, jar", category: "Food and drink", story: "Brines vegetables from nearby farms in small batches." },
    ],
  },
  {
    id: "savannah",
    name: "Savannah",
    state: "Georgia",
    abbr: "GA",
    box: 9,
    status: "Coming soon",
    vibe: "Moss-draped squares, slow afternoons, and sweets made the old way.",
    guide: "The guide card links the city's squares into one lazy afternoon loop.",
    plant: { kind: "magnolia", latin: "Magnolia grandiflora", common: "Southern magnolia", plate: "IX" },
    geo: [-81.1, 32.1],
    items: [
      { maker: "Live Oak Candy Kitchen", product: "Pecan pralines", category: "Food and drink", story: "Stirs every batch in copper pots, just as the founders' family did." },
      { maker: "Marsh Clay Studio", product: "Hand-thrown mug", category: "Home", story: "Throws each mug on a wheel and glazes it in coastal greens and blues." },
      { maker: "Lowcountry Letterpress", product: "Greeting card set", category: "Art and print", story: "Sets type by hand and presses cards on a restored 1950s machine." },
    ],
  },
]

export const currentCity = cities.find((c) => c.status === "This month")!
export const makerCount = cities.reduce((n, c) => n + c.items.length, 0)

export type Plan = {
  id: "Postcard" | "Parcel" | "Crate"
  price: number
  items: string
  blurb: string
  perks: string[]
  featured?: boolean
}

export const plans: Plan[] = [
  {
    id: "Postcard",
    price: 39,
    items: "3 to 4 items",
    blurb: "One taste of the city, with a maker story card.",
    perks: ["Maker story cards", "Skip or cancel anytime"],
  },
  {
    id: "Parcel",
    price: 59,
    items: "5 to 6 items",
    blurb: "Full box plus a city guide and a playlist from a local DJ.",
    perks: ["Maker story cards", "Printed city guide", "Playlist from a local DJ", "Skip or cancel anytime"],
    featured: true,
  },
  {
    id: "Crate",
    price: 89,
    items: "7 to 8 items",
    blurb: "Everything above plus a voucher for a local experience.",
    perks: ["Maker story cards", "Printed city guide", "Playlist from a local DJ", "Local experience voucher", "Skip or cancel anytime"],
  },
]

export const compareRows: { label: string; values: (string | boolean)[] }[] = [
  { label: "Price per month", values: ["$39", "$59", "$89"] },
  { label: "Items per box", values: ["3 to 4", "5 to 6", "7 to 8"] },
  { label: "Maker story cards", values: [true, true, true] },
  { label: "Printed city guide", values: [false, true, true] },
  { label: "Playlist from a local DJ", values: [false, true, true] },
  { label: "Local experience voucher", values: [false, false, true] },
  { label: "Skip or cancel anytime", values: [true, true, true] },
]

export const faqs = [
  { q: "How do I find out which city is next?", a: "We reveal each new city a few days before the box ships. You can always peek at upcoming cities on the Cities page." },
  { q: "Can I skip a month?", a: "Yes. Skip any month before your box is packed and you will not be charged for it." },
  { q: "What if I have food allergies or dietary needs?", a: "Add a note when you sign up. Every box includes a full ingredient list on the packing slip, and we pick makers with clear labels." },
  { q: "Can I send a box as a gift?", a: "Yes. Tick the gift option when you sign up and we will leave the prices off the slip." },
  { q: "How do I cancel?", a: "Cancel any time before your next box is packed. There are no fees and no contracts." },
]

export const nav = [
  { href: "/plans", label: "Plans" },
  { href: "/cities", label: "Cities" },
  { href: "/makers", label: "Our makers" },
  { href: "/about", label: "About" },
]

export const pad2 = (n: number) => String(n).padStart(2, "0")

import type { Metadata, Viewport } from "next"
import { Fraunces, IBM_Plex_Mono, Public_Sans, Silkscreen } from "next/font/google"

import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { SmoothScroll } from "@/components/smooth-scroll"
import "./globals.css"

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
})
const publicSans = Public_Sans({ variable: "--font-public", subsets: ["latin"] })
const plex = IBM_Plex_Mono({ variable: "--font-plex", subsets: ["latin"], weight: ["400", "500", "600"] })
const silk = Silkscreen({ variable: "--font-silk", subsets: ["latin"], weight: ["400", "700"] })

export const metadata: Metadata = {
  title: { default: "Marlowby | Explore your city, one box at a time", template: "%s | Marlowby" },
  description:
    "Marlowby is a monthly subscription box packed with products from small businesses in a different U.S. city every month.",
}

export const viewport: Viewport = { themeColor: "#14213d" }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${publicSans.variable} ${plex.variable} ${silk.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only-focusable fixed left-4 top-4 z-[200] rounded-full bg-coral px-4 py-2 font-semibold text-navy"
        >
          Skip to main content
        </a>
        <SmoothScroll>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  )
}

import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: {
    default: "Rabot Bazaar — Supply Chain Marketplace",
    template: "%s | Rabot Bazaar",
  },
  description:
    "Buy, sell, and trade used warehouse equipment, forklifts, industrial racking, conveyors, robotics, and surplus inventory.",
  keywords: [
    "used warehouse equipment",
    "forklift for sale",
    "pallet rack",
    "surplus inventory",
    "industrial equipment marketplace",
    "supply chain equipment",
  ],
  openGraph: {
    title: "Rabot Bazaar",
    description: "The open marketplace for supply chain equipment and surplus",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-neutral-50 font-sans antialiased">
        {children}
      </body>
    </html>
  )
}

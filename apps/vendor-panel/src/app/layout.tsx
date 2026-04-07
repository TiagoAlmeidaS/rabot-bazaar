import type { Metadata } from "next"
import { Inter } from "next/font/google"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: {
    default: "Vendor Dashboard — Rabot Bazaar",
    template: "%s | Rabot Bazaar Vendor",
  },
  description: "Manage your Rabot Bazaar marketplace listings, orders, and inventory.",
  robots: {
    index: false, // Vendor panel is not public
  },
}

export default function VendorPanelLayout({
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

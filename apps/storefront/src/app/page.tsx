import Link from "next/link"

/**
 * Rabot Bazaar — Marketplace Landing Page
 *
 * Design: Scandinavian minimalism — functional, generous whitespace, typography-driven.
 * Inspired by Faire's clean B2B marketplace aesthetic with eBay's listing familiarity.
 *
 * TODO:
 * - Replace placeholder data with real API calls
 * - Implement full category browsing
 * - Add featured listings carousel
 * - Add recent listings grid
 * - Add search bar with autocomplete
 */

const CATEGORIES = [
  { slug: "forklifts", name: "Forklifts & Lift Equipment", icon: "🏗️", count: 0 },
  { slug: "racking", name: "Racking & Shelving", icon: "📦", count: 0 },
  { slug: "conveyors", name: "Conveyor Systems", icon: "⚙️", count: 0 },
  { slug: "packaging", name: "Packaging Equipment", icon: "🔧", count: 0 },
  { slug: "robotics", name: "Robotics & Automation", icon: "🤖", count: 0 },
  { slug: "material-handling", name: "Material Handling", icon: "🚛", count: 0 },
  { slug: "surplus", name: "Surplus Inventory", icon: "📋", count: 0 },
  { slug: "software", name: "WMS / Software Licenses", icon: "💻", count: 0 },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <header className="border-b border-neutral-200 bg-white sticky top-0 z-50">
        <div className="container-marketplace flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              {/* Logo — TODO: Replace with SVG logo */}
              <div className="h-8 w-8 rounded bg-brand-600" />
              <span className="font-semibold text-neutral-900 text-lg tracking-tight">
                Rabot Bazaar
              </span>
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-sm text-neutral-600">
              <Link href="/listings" className="hover:text-neutral-900 transition-colors">
                Browse
              </Link>
              <Link href="/categories" className="hover:text-neutral-900 transition-colors">
                Categories
              </Link>
              <Link href="/vendors" className="hover:text-neutral-900 transition-colors">
                Sellers
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/listings/new"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-md bg-brand-600 text-white text-sm font-medium hover:bg-brand-700 transition-colors"
            >
              Sell Equipment
            </Link>
            <Link
              href="/auth/login"
              className="px-4 py-2 text-sm text-neutral-700 hover:text-neutral-900"
            >
              Sign in
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-neutral-50 border-b border-neutral-200">
        <div className="container-marketplace py-20">
          <div className="max-w-2xl">
            <p className="text-brand-600 font-medium text-sm tracking-wide uppercase mb-4">
              The open marketplace for supply chain
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-neutral-900 leading-tight mb-6">
              Buy and sell warehouse equipment,{" "}
              <span className="text-brand-600">without the friction.</span>
            </h1>
            <p className="text-xl text-neutral-500 mb-8 leading-relaxed">
              Forklifts, racking, conveyors, robotics, and surplus inventory — all in one place. 
              Purpose-built for supply chain professionals.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/listings"
                className="inline-flex items-center justify-center px-6 py-3 bg-brand-600 text-white font-medium rounded-md hover:bg-brand-700 transition-colors"
              >
                Browse Listings
              </Link>
              <Link
                href="/vendors/register"
                className="inline-flex items-center justify-center px-6 py-3 border border-neutral-300 text-neutral-700 font-medium rounded-md hover:bg-neutral-100 transition-colors"
              >
                Start Selling
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container-marketplace py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold text-neutral-900">Browse by category</h2>
          <Link href="/categories" className="text-sm text-brand-600 hover:text-brand-700">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="group p-5 bg-neutral-50 border border-neutral-200 rounded-lg hover:border-brand-300 hover:bg-brand-50 transition-colors"
            >
              <div className="text-2xl mb-3">{cat.icon}</div>
              <div className="text-sm font-medium text-neutral-900 group-hover:text-brand-700">
                {cat.name}
              </div>
              {cat.count > 0 && (
                <div className="text-xs text-neutral-400 mt-1">{cat.count} listings</div>
              )}
            </Link>
          ))}
        </div>
      </section>

      {/* Recent Listings — placeholder */}
      <section className="container-marketplace py-16 border-t border-neutral-100">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold text-neutral-900">Recent listings</h2>
          <Link href="/listings" className="text-sm text-brand-600 hover:text-brand-700">
            View all →
          </Link>
        </div>
        <div className="listing-grid">
          {/* TODO: Replace with real listing cards from API */}
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="border border-neutral-200 rounded-lg overflow-hidden bg-white hover:shadow-md transition-shadow"
            >
              <div className="aspect-[4/3] bg-neutral-100 animate-pulse" />
              <div className="p-4">
                <div className="h-4 bg-neutral-100 rounded animate-pulse mb-2" />
                <div className="h-3 bg-neutral-100 rounded animate-pulse w-2/3 mb-3" />
                <div className="h-5 bg-neutral-100 rounded animate-pulse w-1/3" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust bar */}
      <section className="bg-neutral-900 text-white py-16">
        <div className="container-marketplace">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
            <div>
              <h3 className="font-semibold text-lg mb-2">Verified sellers</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                All vendors are verified through our KYB process. Buy with confidence.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Escrow protection</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Funds are held securely until you confirm receipt. Dispute resolution included.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Open source</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Built by the{" "}
                <a
                  href="https://github.com/rabot-town"
                  className="underline hover:text-white"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Rabot Town
                </a>{" "}
                community. MIT licensed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200 py-12">
        <div className="container-marketplace">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-neutral-500">
            <div className="flex items-center gap-2">
              <div className="h-5 w-5 rounded bg-brand-600" />
              <span>Rabot Bazaar</span>
            </div>
            <div className="flex items-center gap-6">
              <a
                href="https://github.com/rabot-town/rabot-bazaar"
                className="hover:text-neutral-900 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <Link href="/about" className="hover:text-neutral-900 transition-colors">
                About
              </Link>
              <Link href="/terms" className="hover:text-neutral-900 transition-colors">
                Terms
              </Link>
              <Link href="/privacy" className="hover:text-neutral-900 transition-colors">
                Privacy
              </Link>
            </div>
            <span>© 2024 Rabot Town. MIT License.</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

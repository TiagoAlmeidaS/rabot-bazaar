/**
 * Navbar component — extracted for reuse across pages.
 *
 * TODO:
 * - [ ] Add search bar with autocomplete
 * - [ ] Add cart icon with item count
 * - [ ] Add user dropdown (profile, orders, watchlist, sign out)
 * - [ ] Mobile hamburger menu
 * - [ ] Active state for current route
 */

import Link from "next/link"

export function Navbar() {
  return (
    <header className="border-b border-neutral-200 bg-white sticky top-0 z-50">
      <div className="container-marketplace flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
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
  )
}

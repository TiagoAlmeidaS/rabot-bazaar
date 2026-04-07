/**
 * Vendor Panel — Landing / Login redirect
 *
 * Entry point for the vendor panel. Redirects authenticated vendors to /dashboard.
 *
 * TODO:
 * - [ ] Check auth state and redirect accordingly
 * - [ ] Vendor registration flow (multi-step: business info → KYB → payment setup)
 * - [ ] Login form
 */

import Link from "next/link"

export default function VendorPanelHome() {
  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
      <div className="max-w-md w-full p-8">
        <div className="flex items-center gap-2 mb-8">
          <div className="h-8 w-8 rounded bg-brand-600" />
          <span className="font-semibold text-neutral-900 text-lg tracking-tight">
            Rabot Bazaar
          </span>
          <span className="text-neutral-400 text-sm ml-1">Vendor Portal</span>
        </div>

        <h1 className="text-2xl font-semibold text-neutral-900 mb-2">
          Welcome back
        </h1>
        <p className="text-neutral-500 text-sm mb-8">
          Sign in to manage your listings and orders.
        </p>

        {/* TODO: Replace with real auth form */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Email
            </label>
            <input
              type="email"
              className="w-full px-3 py-2 border border-neutral-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              placeholder="you@company.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Password
            </label>
            <input
              type="password"
              className="w-full px-3 py-2 border border-neutral-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              placeholder="••••••••"
            />
          </div>
          <button
            type="button"
            className="w-full py-2 px-4 bg-brand-600 text-white font-medium rounded-md hover:bg-brand-700 transition-colors text-sm"
          >
            Sign in
          </button>
        </div>

        <p className="text-center text-sm text-neutral-500 mt-6">
          New to Rabot Bazaar?{" "}
          <Link href="/register" className="text-brand-600 hover:text-brand-700">
            Register as a seller
          </Link>
        </p>
      </div>
    </div>
  )
}

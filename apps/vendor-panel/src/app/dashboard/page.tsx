/**
 * Vendor Dashboard — Main overview
 *
 * Shows key metrics, recent activity, and quick actions.
 *
 * TODO:
 * - [ ] Active listings count + link
 * - [ ] Pending orders
 * - [ ] Recent messages (unread count)
 * - [ ] Revenue summary (MTD, total)
 * - [ ] Quick action: Create new listing
 * - [ ] Recent reviews
 * - [ ] Low inventory alerts
 * - [ ] Escrow transactions awaiting confirmation
 */

export default function VendorDashboard() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-neutral-900">Dashboard</h1>
          <p className="text-neutral-500 text-sm mt-1">
            Overview of your Rabot Bazaar seller account
          </p>
        </div>

        {/* Stats grid — TODO: wire to API */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: "Active Listings", value: "—", href: "/listings" },
            { label: "Pending Orders", value: "—", href: "/orders" },
            { label: "Unread Messages", value: "—", href: "/messages" },
            { label: "Revenue (MTD)", value: "—", href: "/payouts" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white border border-neutral-200 rounded-lg p-6"
            >
              <p className="text-xs font-medium text-neutral-500 uppercase tracking-wide mb-1">
                {stat.label}
              </p>
              <p className="text-3xl font-semibold text-neutral-900">{stat.value}</p>
            </div>
          ))}
        </div>

        <p className="text-neutral-400 text-sm">
          Dashboard implementation is in progress. See{" "}
          <a
            href="https://github.com/rabot-town/rabot-bazaar/issues"
            className="text-brand-600 underline"
          >
            open issues
          </a>{" "}
          to contribute.
        </p>
      </div>
    </div>
  )
}

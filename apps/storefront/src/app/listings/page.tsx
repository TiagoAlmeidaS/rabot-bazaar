/**
 * Listings Browse Page
 *
 * Full marketplace search page with filters and listing grid.
 *
 * TODO:
 * - [ ] Implement search bar with URL query params
 * - [ ] Category filter sidebar
 * - [ ] Condition filter (New, Like New, Good, Fair, Parts Only)
 * - [ ] Price range slider
 * - [ ] Location + radius filter
 * - [ ] Sort options (Newest, Price: Low-High, Price: High-Low, Most Viewed)
 * - [ ] Pagination
 * - [ ] Fetch listings from MedusaJS API
 */

export default function ListingsPage() {
  return (
    <div className="min-h-screen bg-white">
      <main className="container-marketplace py-10">
        <h1 className="text-2xl font-semibold text-neutral-900 mb-6">All Listings</h1>
        <p className="text-neutral-500">
          Listings page coming soon. See the{" "}
          <a
            href="https://github.com/rabot-town/rabot-bazaar/issues"
            className="text-brand-600 underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            open issues
          </a>{" "}
          to contribute.
        </p>
      </main>
    </div>
  )
}

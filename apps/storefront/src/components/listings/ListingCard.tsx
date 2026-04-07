import Link from "next/link"
import Image from "next/image"

/**
 * ListingCard
 *
 * Reusable listing card component for grid and list views.
 * Shows thumbnail, title, condition badge, price, and seller info.
 *
 * Design: Clean, functional — inspired by Faire's product card aesthetic.
 *
 * TODO:
 * - [ ] Implement with real Listing type from packages/shared
 * - [ ] Add save/watchlist button
 * - [ ] Add quick-view modal
 * - [ ] Add condition badge component
 * - [ ] Add lazy loading for images
 */

export type ListingCondition = "new" | "like-new" | "good" | "fair" | "parts"

export interface ListingCardProps {
  id: string
  title: string
  price: number
  currency: string
  condition: ListingCondition
  location: string
  thumbnailUrl?: string
  vendorName: string
  vendorRating?: number
  slug: string
}

const CONDITION_LABELS: Record<ListingCondition, string> = {
  "new": "New",
  "like-new": "Like New",
  "good": "Good",
  "fair": "Fair",
  "parts": "Parts Only",
}

const CONDITION_CLASSES: Record<ListingCondition, string> = {
  "new": "condition-badge-new",
  "like-new": "condition-badge-new",
  "good": "condition-badge-good",
  "fair": "condition-badge-fair",
  "parts": "condition-badge-parts",
}

export function ListingCard({
  id,
  title,
  price,
  currency,
  condition,
  location,
  thumbnailUrl,
  vendorName,
  vendorRating,
  slug,
}: ListingCardProps) {
  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price)

  return (
    <Link
      href={`/listings/${slug}`}
      className="group block border border-neutral-200 rounded-lg overflow-hidden bg-white hover:shadow-md transition-shadow"
    >
      {/* Thumbnail */}
      <div className="aspect-[4/3] bg-neutral-100 relative overflow-hidden">
        {thumbnailUrl ? (
          <Image
            src={thumbnailUrl}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-neutral-300 text-4xl">
            📦
          </div>
        )}
        <div className="absolute top-3 left-3">
          <span className={CONDITION_CLASSES[condition]}>
            {CONDITION_LABELS[condition]}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-medium text-neutral-900 text-sm leading-snug mb-1 line-clamp-2 group-hover:text-brand-600 transition-colors">
          {title}
        </h3>
        <p className="text-xs text-neutral-400 mb-3">{location}</p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-neutral-900">{formattedPrice}</span>
          <span className="text-xs text-neutral-400">{vendorName}</span>
        </div>
      </div>
    </Link>
  )
}

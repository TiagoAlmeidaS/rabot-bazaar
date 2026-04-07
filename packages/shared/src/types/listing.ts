/**
 * Shared Listing Types
 *
 * Used by storefront, vendor panel, and API.
 */

export type ListingCondition =
  | "new"
  | "like-new"
  | "good"
  | "fair"
  | "parts-only"

export type ListingStatus =
  | "draft"
  | "pending-review"
  | "published"
  | "sold"
  | "expired"
  | "archived"

export type ListingType = "fixed-price" | "make-offer" | "auction"

export interface ListingImage {
  id: string
  url: string
  altText?: string
  isPrimary: boolean
  sortOrder: number
}

export interface ListingLocation {
  city: string
  state: string
  country: string
  zipCode?: string
  /** Whether the listing can be shipped */
  shippingAvailable: boolean
  /** Whether local pickup is available */
  localPickupAvailable: boolean
}

export interface Listing {
  id: string
  slug: string
  title: string
  description: string
  condition: ListingCondition
  status: ListingStatus
  type: ListingType
  price: number
  currency: string
  /** Category path, e.g. ["Forklifts & Lift Equipment", "Counterbalance", "Electric"] */
  categoryPath: string[]
  images: ListingImage[]
  location: ListingLocation
  vendorId: string
  vendorName: string
  viewCount: number
  /** Custom attributes (e.g. weight capacity, height, brand, model, year) */
  attributes: Record<string, string | number>
  createdAt: string
  updatedAt: string
  expiresAt?: string
}

export interface CreateListingInput {
  title: string
  description: string
  condition: ListingCondition
  type: ListingType
  price: number
  currency: string
  categoryPath: string[]
  location: ListingLocation
  attributes?: Record<string, string | number>
}

export interface SearchListingsInput {
  query?: string
  categorySlug?: string
  condition?: ListingCondition[]
  minPrice?: number
  maxPrice?: number
  city?: string
  state?: string
  radiusKm?: number
  sort?: "newest" | "price-asc" | "price-desc" | "most-viewed"
  offset?: number
  limit?: number
}

export interface SearchListingsOutput {
  listings: Listing[]
  count: number
  offset: number
  limit: number
}

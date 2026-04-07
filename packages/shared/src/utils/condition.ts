/**
 * Equipment condition utilities
 */

import type { ListingCondition } from "../types/listing"

export const CONDITION_LABELS: Record<ListingCondition, string> = {
  "new": "New",
  "like-new": "Like New",
  "good": "Good",
  "fair": "Fair",
  "parts-only": "Parts Only",
}

export const CONDITION_DESCRIPTIONS: Record<ListingCondition, string> = {
  "new": "Brand new, unused, in original packaging.",
  "like-new": "Used briefly, no visible wear. Works perfectly.",
  "good": "Normal wear from regular use. Fully functional.",
  "fair": "Significant wear or minor defects. Still functional.",
  "parts-only": "Not fully functional. Sold for parts or repair.",
}

/**
 * Returns a Tailwind color class set for each condition.
 */
export const CONDITION_COLORS: Record<
  ListingCondition,
  { bg: string; text: string; border: string }
> = {
  "new": { bg: "bg-green-100", text: "text-green-800", border: "border-green-200" },
  "like-new": { bg: "bg-green-50", text: "text-green-700", border: "border-green-100" },
  "good": { bg: "bg-blue-100", text: "text-blue-800", border: "border-blue-200" },
  "fair": { bg: "bg-amber-100", text: "text-amber-800", border: "border-amber-200" },
  "parts-only": { bg: "bg-red-100", text: "text-red-800", border: "border-red-200" },
}

/**
 * All conditions in display order.
 */
export const CONDITIONS_ORDERED: ListingCondition[] = [
  "new",
  "like-new",
  "good",
  "fair",
  "parts-only",
]

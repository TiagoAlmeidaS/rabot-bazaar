/**
 * Shared Review / Reputation Types
 */

export type ReviewRole = "buyer" | "seller"

export interface ReviewSubScores {
  itemAsDescribed: 1 | 2 | 3 | 4 | 5
  communication: 1 | 2 | 3 | 4 | 5
  shippingSpeed: 1 | 2 | 3 | 4 | 5
  packagingQuality: 1 | 2 | 3 | 4 | 5
}

export interface Review {
  id: string
  orderId: string
  listingId: string
  reviewerId: string
  reviewerName: string
  reviewerRole: ReviewRole
  subjectId: string
  overallRating: 1 | 2 | 3 | 4 | 5
  subScores?: ReviewSubScores
  content: string
  isFlagged: boolean
  createdAt: string
}

export interface CreateReviewInput {
  orderId: string
  overallRating: 1 | 2 | 3 | 4 | 5
  subScores?: ReviewSubScores
  content: string
}

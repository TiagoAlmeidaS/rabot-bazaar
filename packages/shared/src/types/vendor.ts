/**
 * Shared Vendor Types
 */

export type VendorStatus =
  | "pending-verification"
  | "verified"
  | "suspended"
  | "banned"

export type VendorMemberRole = "owner" | "manager" | "staff"

export interface VendorMember {
  id: string
  vendorId: string
  userId: string
  role: VendorMemberRole
  name: string
  email: string
  createdAt: string
}

export interface VendorProfile {
  id: string
  name: string
  description?: string
  logoUrl?: string
  bannerUrl?: string
  website?: string
  phone?: string
  email: string
  location: {
    city: string
    state: string
    country: string
  }
  status: VendorStatus
  /** Stripe Connect account ID for payouts */
  stripeAccountId?: string
  createdAt: string
}

export interface VendorStats {
  activeListings: number
  totalSales: number
  totalRevenue: number
  averageRating: number
  reviewCount: number
  responseRate: number
  /** Average response time in hours */
  avgResponseTimeHours: number
}

export interface VendorReputation {
  averageRating: number
  reviewCount: number
  ratingBreakdown: {
    5: number
    4: number
    3: number
    2: number
    1: number
  }
  subScores: {
    itemAsDescribed: number
    communication: number
    shippingSpeed: number
    packagingQuality: number
  }
  badges: VendorBadge[]
}

export type VendorBadgeType =
  | "verified"
  | "top-rated"
  | "fast-shipper"
  | "power-seller"
  | "trusted-seller"

export interface VendorBadge {
  type: VendorBadgeType
  label: string
  earnedAt: string
}

export interface RegisterVendorInput {
  businessName: string
  businessType: "individual" | "llc" | "corporation" | "other"
  contactName: string
  email: string
  phone: string
  website?: string
  city: string
  state: string
  country: string
  description?: string
}

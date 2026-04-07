/**
 * Reputation Module
 *
 * Manages reviews, ratings, and trust scores for vendors and buyers.
 * Critical for a used-equipment marketplace where trust is paramount.
 *
 * Key entities:
 * - Review: Post-transaction review (buyer reviews vendor, vendor reviews buyer)
 * - Rating: Aggregate score with sub-categories (accuracy, shipping, communication)
 * - ReputationBadge: Earned badges (Verified Seller, Top Rated, Fast Shipper)
 *
 * Rating sub-categories (inspired by eBay):
 * - Item as described (1-5)
 * - Communication (1-5)
 * - Shipping speed (1-5)
 * - Packaging quality (1-5)
 *
 * TODO:
 * - [ ] Define Review data model
 * - [ ] Aggregate rating computation
 * - [ ] Badge assignment rules
 * - [ ] Review moderation (flag inappropriate reviews)
 * - [ ] Prevent review manipulation
 * - [ ] Integrate with vendor profile display
 */

import ReputationModuleService from "./service"
import { Module } from "@medusajs/framework/utils"

export const REPUTATION_MODULE = "reputation"

export default Module(REPUTATION_MODULE, {
  service: ReputationModuleService,
})

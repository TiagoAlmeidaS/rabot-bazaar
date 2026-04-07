/**
 * Listings Module
 *
 * Manages marketplace listings for used supply chain equipment and surplus inventory.
 * Each listing belongs to a vendor and includes condition grading, pricing, location, and images.
 *
 * Key entities:
 * - Listing: A for-sale item posted by a vendor
 * - ListingCategory: Hierarchical category (Forklifts > Counterbalance > Electric)
 * - ListingCondition: Graded condition (New, Like New, Good, Fair, Parts Only)
 * - ListingImage: Images attached to a listing
 *
 * References:
 * - Mercur marketplace module: https://github.com/mercurjs/mercur
 * - MedusaJS custom modules: https://docs.medusajs.com/learn/fundamentals/modules
 *
 * TODO:
 * - [ ] Define Listing data model (MikroORM entity)
 * - [ ] Define ListingCategory data model
 * - [ ] Implement ListingModuleService (CRUD operations)
 * - [ ] Add search indexing (MeiliSearch or Typesense)
 * - [ ] Add condition grading schema
 * - [ ] Add geo/location support for proximity search
 */

import ListingModuleService from "./service"
import { Module } from "@medusajs/framework/utils"

export const LISTING_MODULE = "listing"

export default Module(LISTING_MODULE, {
  service: ListingModuleService,
})

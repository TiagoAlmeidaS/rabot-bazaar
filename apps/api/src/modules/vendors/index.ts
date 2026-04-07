/**
 * Vendors Module
 *
 * Manages vendor (seller) registration, onboarding, and profiles.
 * A vendor is a business or individual that lists items for sale on Rabot Bazaar.
 *
 * Key entities:
 * - Vendor: A registered seller entity with profile, verification status
 * - VendorMember: Staff members with roles (owner, manager, staff)
 * - VendorDocument: KYB (Know Your Business) documents for trust verification
 *
 * Inspired by Mercur's vendor module:
 * https://github.com/mercurjs/mercur/tree/main/apps/backend/src/modules/vendor
 *
 * TODO:
 * - [ ] Define Vendor data model
 * - [ ] Define VendorMember data model with roles
 * - [ ] Implement vendor registration workflow
 * - [ ] Implement vendor approval/verification flow
 * - [ ] Add vendor analytics (views, inquiries, sales)
 * - [ ] Integrate with Stripe Connect for payouts
 */

import VendorModuleService from "./service"
import { Module } from "@medusajs/framework/utils"

export const VENDOR_MODULE = "vendor"

export default Module(VENDOR_MODULE, {
  service: VendorModuleService,
})

import { MedusaService } from "@medusajs/framework/utils"

/**
 * VendorModuleService
 *
 * Core service for vendor management.
 *
 * TODO: Add Vendor and VendorMember entities once data models are defined.
 */
class VendorModuleService extends MedusaService({}) {
  /**
   * TODO: registerVendor(input: RegisterVendorInput): Promise<Vendor>
   * - Create vendor profile
   * - Send welcome email
   * - Trigger KYB verification flow
   */

  /**
   * TODO: approveVendor(vendorId: string): Promise<Vendor>
   * - Admin approves vendor after KYB review
   * - Enables listing creation
   */

  /**
   * TODO: getVendorStats(vendorId: string): Promise<VendorStats>
   * - Active listings count
   * - Total sales, revenue
   * - Average rating
   * - Response rate and time
   */

  /**
   * TODO: suspendVendor(vendorId: string, reason: string): Promise<Vendor>
   * - Suspend vendor for policy violations
   */
}

export default VendorModuleService

import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"

/**
 * Vendor Routes
 *
 * REST API endpoints for vendor management.
 *
 * TODO:
 * - POST /vendor/register          — Vendor registration
 * - GET  /vendor/me                — Get current vendor profile
 * - PUT  /vendor/me                — Update vendor profile
 * - GET  /store/vendors/:id        — Public vendor profile page
 * - GET  /store/vendors/:id/listings — Vendor's active listings
 * - POST /vendor/me/documents      — Upload KYB documents
 */

// GET /store/vendors/:id (public vendor profile)
export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const { id } = req.params
  // TODO: Fetch vendor public profile with active listings and reputation
  res.json({
    vendor: null,
    message: `Vendor ${id} profile not yet implemented`,
  })
}

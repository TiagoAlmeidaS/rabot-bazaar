import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"

/**
 * Listing Routes
 *
 * REST API endpoints for marketplace listings.
 *
 * TODO:
 * - GET  /store/listings          — Search/list all published listings
 * - GET  /store/listings/:id      — Get single listing detail
 * - POST /vendor/listings         — Create new listing (vendor auth required)
 * - PUT  /vendor/listings/:id     — Update listing (owner only)
 * - DELETE /vendor/listings/:id   — Delete/deactivate listing (owner only)
 * - POST /store/listings/:id/inquire — Start messaging thread about listing
 *
 * Reference Mercur API structure:
 * https://github.com/mercurjs/mercur/tree/main/apps/backend/src/api
 */

// GET /store/listings
export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  // TODO: Implement listing search and filter
  // Query params: category, condition, min_price, max_price, location, radius, sort, page, limit
  res.json({
    listings: [],
    count: 0,
    offset: 0,
    limit: 20,
  })
}

// POST /vendor/listings
export const POST = async (req: MedusaRequest, res: MedusaResponse) => {
  // TODO: Create new listing
  // Validate vendor auth, required fields, and image uploads
  res.status(201).json({
    listing: null,
    message: "Listing creation not yet implemented",
  })
}

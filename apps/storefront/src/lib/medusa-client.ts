/**
 * MedusaJS client configuration for the storefront.
 *
 * Uses the official @medusajs/js-sdk for type-safe API calls.
 *
 * TODO:
 * - Configure auth token storage
 * - Add request/response interceptors for error handling
 * - Add retry logic for failed requests
 */

import Medusa from "@medusajs/js-sdk"

const BACKEND_URL =
  process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "http://localhost:9000"

export const medusaClient = new Medusa({
  baseUrl: BACKEND_URL,
  debug: process.env.NODE_ENV === "development",
  auth: {
    type: "session",
  },
})

export default medusaClient

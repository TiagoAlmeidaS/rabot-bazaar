/**
 * Escrow Module
 *
 * Manages escrow-style payment holds for high-value transactions.
 * Funds are held until buyer confirms receipt and satisfactory condition.
 * Provides dispute resolution mechanism for both parties.
 *
 * Key entities:
 * - EscrowTransaction: Tracks fund hold, release, and dispute states
 * - EscrowDispute: Dispute case with evidence and resolution
 *
 * TODO:
 * - [ ] Define EscrowTransaction data model
 * - [ ] Integrate with Stripe (PaymentIntents with manual capture)
 * - [ ] Implement buyer confirmation flow (inspect period)
 * - [ ] Implement seller payout on confirmation
 * - [ ] Implement dispute filing and resolution
 * - [ ] Admin arbitration tools
 * - [ ] Configurable inspection windows (e.g., 48h, 72h for large equipment)
 */

import EscrowModuleService from "./service"
import { Module } from "@medusajs/framework/utils"

export const ESCROW_MODULE = "escrow"

export default Module(ESCROW_MODULE, {
  service: EscrowModuleService,
})

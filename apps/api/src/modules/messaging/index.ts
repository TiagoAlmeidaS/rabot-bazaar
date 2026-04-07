/**
 * Messaging Module
 *
 * Enables direct communication between buyers and sellers about listings.
 * Keeps all communication on-platform for trust and dispute resolution.
 *
 * Key entities:
 * - Conversation: A thread between a buyer and seller about a specific listing
 * - Message: An individual message within a conversation
 * - MessageAttachment: Images or files shared in messages
 *
 * TODO:
 * - [ ] Define Conversation and Message data models
 * - [ ] Implement real-time messaging with Redis pub/sub or WebSockets
 * - [ ] Add email notification for new messages
 * - [ ] Add read receipts
 * - [ ] Add message moderation (spam/abuse detection)
 * - [ ] Implement offer-making within messaging thread
 */

import MessagingModuleService from "./service"
import { Module } from "@medusajs/framework/utils"

export const MESSAGING_MODULE = "messaging"

export default Module(MESSAGING_MODULE, {
  service: MessagingModuleService,
})

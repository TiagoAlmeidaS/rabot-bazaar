import { MedusaService } from "@medusajs/framework/utils"

/**
 * MessagingModuleService
 *
 * Handles buyer-seller communications.
 *
 * TODO: Add Conversation and Message entities once data models are defined.
 */
class MessagingModuleService extends MedusaService({}) {
  /**
   * TODO: startConversation(buyerId, vendorId, listingId, message): Promise<Conversation>
   * - Creates a new conversation thread about a specific listing
   * - Sends notification to vendor
   */

  /**
   * TODO: sendMessage(conversationId, senderId, content): Promise<Message>
   * - Adds message to conversation
   * - Notifies recipient via email if offline
   */

  /**
   * TODO: getConversations(userId): Promise<Conversation[]>
   * - Returns all conversations for buyer or vendor
   * - Includes unread message counts
   */

  /**
   * TODO: markAsRead(conversationId, userId): Promise<void>
   */
}

export default MessagingModuleService

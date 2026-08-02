import { Injectable } from "@nestjs/common";
import { ChatReadRepository } from "./chat-read.repository";

@Injectable()
export class ChatReadService {
  constructor(private readonly chatReadRepository: ChatReadRepository) {}

  async getInbox(userId: string, cursor?: string) {
    const result = await this.chatReadRepository.getInbox(userId, 20, cursor);
    return {
      userId,
      items: result.items,
      nextCursor: result.nextCursor,
    };
  }

  async markAsRead(userId: string, messageId: string) {
    const result = await this.chatReadRepository.markAsRead(userId, messageId);
    const readAt = result.readAt ?? new Date();

    return {
      ok: true,
      userId,
      messageId,
      readAt: readAt.toISOString(),
    };
  }

  async unreadCount(userId: string) {
    const count = await this.chatReadRepository.getUnreadCount(userId);
    return { userId, unreadCount: count };
  }
}

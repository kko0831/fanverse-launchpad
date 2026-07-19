import { Injectable } from "@nestjs/common";
import { NotificationRepository } from "./notification.repository";

@Injectable()
export class NotificationService {
  constructor(
    private readonly notificationRepository: NotificationRepository,
  ) {}

  async list(userId?: string, cursor?: string) {
    const items = await this.notificationRepository.list(userId, cursor);
    return {
      ok: true,
      userId: userId ?? null,
      cursor: cursor ?? null,
      items,
      nextCursor: items.length > 0 ? items[items.length - 1].id : null,
    };
  }

  async unreadCount(userId?: string) {
    const unreadCount = await this.notificationRepository.unreadCount(userId);
    return {
      ok: true,
      userId: userId ?? null,
      unreadCount,
    };
  }

  async markRead(notificationId: string, userId: string) {
    const updated = await this.notificationRepository.markRead(notificationId);
    return {
      ok: true,
      notificationId,
      userId,
      readAt: updated.readAt,
    };
  }
}

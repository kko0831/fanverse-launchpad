import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma.service";

@Injectable()
export class NotificationRepository {
  constructor(private readonly prisma: PrismaService) {}

  list(userId?: string, cursor?: string) {
    return this.prisma.notification.findMany({
      where: {
        userId,
      },
      orderBy: { createdAt: "desc" },
      take: 20,
      skip: cursor ? 1 : 0,
      cursor: cursor ? { id: cursor } : undefined,
    });
  }

  unreadCount(userId?: string) {
    return this.prisma.notification.count({
      where: {
        userId,
        readAt: null,
      },
    });
  }

  markRead(notificationId: string) {
    return this.prisma.notification.update({
      where: { id: notificationId },
      data: { readAt: new Date() },
    });
  }
}

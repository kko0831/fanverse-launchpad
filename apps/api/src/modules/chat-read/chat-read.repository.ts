import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma.service";

@Injectable()
export class ChatReadRepository {
  constructor(private readonly prisma: PrismaService) {}

  async getInbox(userId: string, limit: number = 20, cursor?: string) {
    const items = await this.prisma.messageRecipient.findMany({
      where: { userId },
      include: {
        message: {
          include: { artist: true },
        },
      },
      orderBy: { deliveredAt: "desc" },
      take: limit,
      skip: cursor ? 1 : 0,
      cursor: cursor ? { id: cursor } : undefined,
    });

    return {
      items: items.map((item: any) => ({
        messageId: item.messageId,
        artistId: item.message.artistId,
        artistName: item.message.artist.displayName,
        title: item.message.title,
        preview: item.message.body.substring(0, 100),
        deliveredAt: item.deliveredAt,
        readAt: item.readAt,
      })),
      nextCursor: items.length === limit ? items[items.length - 1].id : null,
    };
  }

  async getMessageDetail(userId: string, messageId: string) {
    return this.prisma.messageRecipient.findUnique({
      where: {
        messageId_userId: { messageId, userId },
      },
      include: {
        message: {
          include: { artist: true },
        },
      },
    });
  }

  async markAsRead(userId: string, messageId: string) {
    return this.prisma.messageRecipient.update({
      where: {
        messageId_userId: { messageId, userId },
      },
      data: {
        readAt: new Date(),
      },
    });
  }

  async getUnreadCount(userId: string) {
    return this.prisma.messageRecipient.count({
      where: {
        userId,
        readAt: null,
      },
    });
  }
}

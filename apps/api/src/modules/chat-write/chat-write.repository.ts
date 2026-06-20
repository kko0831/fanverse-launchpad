import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma.service";

@Injectable()
export class ChatWriteRepository {
  constructor(private readonly prisma: PrismaService) {}

  async createMessage(data: {
    fandomId: string;
    artistId: string;
    title: string;
    body: string;
    scheduledAt?: Date;
  }) {
    return this.prisma.artistMessage.create({
      data: {
        fandomId: data.fandomId,
        artistId: data.artistId,
        title: data.title,
        body: data.body,
        sentAt: data.scheduledAt ?? new Date(),
      },
    });
  }

  async getMessageById(messageId: string) {
    return this.prisma.artistMessage.findUnique({
      where: { id: messageId },
    });
  }

  async createMessageRecipients(messageId: string, userIds: string[]) {
    return this.prisma.messageRecipient.createMany({
      data: userIds.map((userId: string) => ({
        messageId,
        userId,
        deliveredAt: new Date(),
      })),
      skipDuplicates: true,
    });
  }

  async getMessageRecipientCount(messageId: string) {
    return this.prisma.messageRecipient.count({
      where: { messageId },
    });
  }
}

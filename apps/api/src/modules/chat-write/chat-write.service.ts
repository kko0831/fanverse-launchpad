import { Injectable } from "@nestjs/common";
import { EntitlementService } from "../entitlement/entitlement.service";
import { ChatWriteRepository } from "./chat-write.repository";
import { CreateArtistMessageDto } from "./dto/create-artist-message.dto";

@Injectable()
export class ChatWriteService {
  constructor(
    private readonly chatWriteRepository: ChatWriteRepository,
    private readonly entitlementService: EntitlementService,
  ) {}

  async createMessage(dto: CreateArtistMessageDto) {
    const message = await this.chatWriteRepository.createMessage({
      fandomId: dto.fandomId,
      artistId: dto.artistId,
      title: "",
      body: dto.body,
      scheduledAt: dto.scheduledAt ? new Date(dto.scheduledAt) : undefined,
    });

    return {
      id: message.id,
      artistId: message.artistId,
      fandomId: message.fandomId,
      body: message.body,
      status: dto.scheduledAt ? "SCHEDULED" : "DRAFT",
      scheduledAt: dto.scheduledAt ?? null,
    };
  }

  async publishNow(messageId: string, artistId: string) {
    const snapshot = await this.entitlementService.listEntitledUsersForArtist(
      artistId,
      new Date(),
      1000,
    );

    if (snapshot.userIds.length > 0) {
      await this.chatWriteRepository.createMessageRecipients(
        messageId,
        snapshot.userIds,
      );
    }

    return {
      ok: true,
      messageId,
      recipientCount: snapshot.userIds.length,
      note: "recipient snapshot fixed at publish time",
    };
  }
}

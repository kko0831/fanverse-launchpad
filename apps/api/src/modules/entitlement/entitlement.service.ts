import { Injectable } from "@nestjs/common";
import { EntitlementSummaryDto } from "./dto/entitlement-summary.dto";
import { EntitlementRepository } from "./entitlement.repository";

@Injectable()
export class EntitlementService {
  constructor(private readonly entitlementRepository: EntitlementRepository) {}

  async getSummary(userId: string): Promise<EntitlementSummaryDto> {
    return this.entitlementRepository.getSummary(userId);
  }

  async selectArtist(userId: string, artistId: string) {
    const result = await this.entitlementRepository.selectArtist(
      userId,
      artistId,
    );
    return { ok: true, userId, artistId, selectedAt: result.selectedAt };
  }

  async unselectArtist(userId: string, artistId: string) {
    await this.entitlementRepository.unselectArtist(userId, artistId);
    return { ok: true, userId, artistId };
  }

  async hasMessageEntitlement(userId: string, artistId: string, at: Date) {
    const subscription =
      await this.entitlementRepository.getActiveSubscription(userId);
    const selections =
      await this.entitlementRepository.getSelectedArtists(userId);
    const isSelected = selections.some((s: any) => s.artistId === artistId);
    return { allowed: subscription ? isSelected : false, userId, artistId, at };
  }

  async listEntitledUsersForArtist(
    artistId: string,
    at: Date,
    limit = 1000,
    cursor?: string,
  ) {
    const result = await this.entitlementRepository.getEntitledUsers(
      artistId,
      limit,
      cursor,
    );
    return {
      artistId,
      at,
      limit,
      cursor: cursor ?? null,
      userIds: result.userIds,
      nextCursor: result.nextCursor,
    };
  }
}

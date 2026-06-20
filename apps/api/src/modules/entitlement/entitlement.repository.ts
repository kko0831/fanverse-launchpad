import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma.service";
import { EntitlementSummaryDto } from "./dto/entitlement-summary.dto";

@Injectable()
export class EntitlementRepository {
  constructor(private readonly prisma: PrismaService) {}

  async getActiveSubscription(userId: string) {
    return this.prisma.subscription.findFirst({
      where: {
        userId,
        status: "ACTIVE",
        endedAt: null,
      },
      include: {
        membershipPlan: true,
      },
    });
  }

  async getSelectedArtists(userId: string) {
    return (this.prisma as any).artistSelection.findMany({
      where: {
        userId,
        active: true,
        endedAt: null,
      },
      include: {
        artist: true,
      },
    });
  }

  async selectArtist(userId: string, artistId: string) {
    return (this.prisma as any).artistSelection.upsert({
      where: {
        userId_artistId: { userId, artistId },
      },
      create: {
        userId,
        artistId,
        active: true,
      },
      update: {
        active: true,
        endedAt: null,
      },
    });
  }

  async unselectArtist(userId: string, artistId: string) {
    return (this.prisma as any).artistSelection.update({
      where: {
        userId_artistId: { userId, artistId },
      },
      data: {
        active: false,
        endedAt: new Date(),
      },
    });
  }

  async getEntitledUsers(
    artistId: string,
    limit: number = 1000,
    cursor?: string,
  ) {
    const selections = await (this.prisma as any).artistSelection.findMany({
      where: {
        artistId,
        active: true,
        endedAt: null,
      },
      include: {
        user: {
          include: {
            subscriptions: {
              where: {
                status: "ACTIVE",
                endedAt: null,
              },
            },
          },
        },
      },
      take: limit,
      skip: cursor ? 1 : 0,
      cursor: cursor ? { id: cursor } : undefined,
    });

    const entitledUserIds = selections
      .filter((s: any) => s.user.subscriptions.length > 0)
      .map((s: any) => s.userId);

    return {
      userIds: entitledUserIds,
      nextCursor:
        selections.length === limit
          ? selections[selections.length - 1].id
          : null,
    };
  }

  async getSummary(userId: string): Promise<EntitlementSummaryDto> {
    const subscription = await this.getActiveSubscription(userId);
    const selections = await this.getSelectedArtists(userId);

    return {
      userId,
      planId: subscription?.membershipPlanId ?? null,
      slotsTotal: subscription?.membershipPlan?.name === "Premium" ? 3 : 1,
      slotsUsed: selections.length,
      selectedArtistIds: selections.map((s: any) => s.artistId),
      subscriptionStatus: subscription?.status ?? ("NONE" as any),
    };
  }
}

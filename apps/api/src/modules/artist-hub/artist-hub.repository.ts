import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma.service";

@Injectable()
export class ArtistHubRepository {
  constructor(private readonly prisma: PrismaService) {}

  listArtists() {
    return this.prisma.artist.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
      select: {
        id: true,
        displayName: true,
        profileImageUrl: true,
      },
    });
  }

  getArtist(artistId: string) {
    return this.prisma.artist.findUnique({
      where: { id: artistId },
    });
  }

  getArtistPage(artistId: string) {
    return this.prisma.artistPage.findFirst({
      where: { artistId },
      orderBy: { createdAt: "desc" },
    });
  }

  selectArtist(userId: string, artistId: string) {
    return this.prisma.artistSelection.upsert({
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

  unselectArtist(userId: string, artistId: string) {
    return this.prisma.artistSelection.update({
      where: {
        userId_artistId: { userId, artistId },
      },
      data: {
        active: false,
        endedAt: new Date(),
      },
    });
  }

  async getSummary(artistId: string) {
    const [contentCount, postCount, eventCount] =
      await this.prisma.$transaction([
        this.prisma.artistContent.count({ where: { artistId } }),
        this.prisma.artistPost.count({ where: { artistId } }),
        this.prisma.eventPost.count({ where: { artistId } }),
      ]);

    return { contentCount, postCount, eventCount };
  }
}

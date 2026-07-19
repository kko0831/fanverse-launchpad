import { Injectable } from "@nestjs/common";
import { ArtistHubRepository } from "./artist-hub.repository";

@Injectable()
export class ArtistHubService {
  constructor(private readonly artistHubRepository: ArtistHubRepository) {}

  async listArtists() {
    const items = await this.artistHubRepository.listArtists();
    return {
      ok: true,
      items,
    };
  }

  async getArtist(artistId: string) {
    const artist = await this.artistHubRepository.getArtist(artistId);
    return {
      ok: !!artist,
      artist,
    };
  }

  async getArtistPage(artistId: string) {
    const page = await this.artistHubRepository.getArtistPage(artistId);
    return {
      ok: !!page,
      page,
    };
  }

  async selectArtist(artistId: string, userId: string) {
    const result = await this.artistHubRepository.selectArtist(
      userId,
      artistId,
    );
    return {
      ok: true,
      artistId,
      userId,
      selectedAt: result.selectedAt,
    };
  }

  async unselectArtist(artistId: string, userId: string) {
    const result = await this.artistHubRepository.unselectArtist(
      userId,
      artistId,
    );
    return {
      ok: true,
      artistId,
      userId,
      endedAt: result.endedAt,
    };
  }

  async getSummary(artistId: string, userId?: string) {
    const stats = await this.artistHubRepository.getSummary(artistId);
    return {
      ok: true,
      artistId,
      userId: userId ?? null,
      stats,
    };
  }
}

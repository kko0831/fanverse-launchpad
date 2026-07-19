import { Module } from "@nestjs/common";
import { ArtistHubController } from "./artist-hub.controller";
import { ArtistHubRepository } from "./artist-hub.repository";
import { ArtistHubService } from "./artist-hub.service";
import { PrismaService } from "../../prisma.service";

@Module({
  controllers: [ArtistHubController],
  providers: [PrismaService, ArtistHubRepository, ArtistHubService],
  exports: [ArtistHubService],
})
export class ArtistHubModule {}

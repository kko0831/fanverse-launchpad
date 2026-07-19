import { Module } from "@nestjs/common";
import { ContentController } from "./content.controller";
import { ContentRepository } from "./content.repository";
import { ContentService } from "./content.service";
import { PrismaService } from "../../prisma.service";

@Module({
  controllers: [ContentController],
  providers: [PrismaService, ContentRepository, ContentService],
  exports: [ContentService],
})
export class ContentModule {}

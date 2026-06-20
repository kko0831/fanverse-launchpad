import { Module } from "@nestjs/common";
import { ChatReadController } from "./chat-read.controller";
import { ChatReadRepository } from "./chat-read.repository";
import { ChatReadService } from "./chat-read.service";
import { PrismaService } from "../../prisma.service";

@Module({
  controllers: [ChatReadController],
  providers: [PrismaService, ChatReadRepository, ChatReadService],
  exports: [ChatReadService],
})
export class ChatReadModule {}

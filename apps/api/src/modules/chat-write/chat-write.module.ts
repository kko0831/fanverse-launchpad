import { Module } from "@nestjs/common";
import { EntitlementModule } from "../entitlement/entitlement.module";
import { ChatWriteController } from "./chat-write.controller";
import { ChatWriteRepository } from "./chat-write.repository";
import { ChatWriteService } from "./chat-write.service";
import { PrismaService } from "../../prisma.service";

@Module({
  imports: [EntitlementModule],
  controllers: [ChatWriteController],
  providers: [PrismaService, ChatWriteRepository, ChatWriteService],
  exports: [ChatWriteService],
})
export class ChatWriteModule {}

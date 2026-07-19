import { Module } from "@nestjs/common";
import { NotificationController } from "./notification.controller";
import { NotificationRepository } from "./notification.repository";
import { NotificationService } from "./notification.service";
import { PrismaService } from "../../prisma.service";

@Module({
  controllers: [NotificationController],
  providers: [PrismaService, NotificationRepository, NotificationService],
  exports: [NotificationService],
})
export class NotificationModule {}

import { Module } from "@nestjs/common";
import { EventController } from "./event.controller";
import { EventRepository } from "./event.repository";
import { EventService } from "./event.service";
import { PrismaService } from "../../prisma.service";

@Module({
  controllers: [EventController],
  providers: [PrismaService, EventRepository, EventService],
  exports: [EventService],
})
export class EventModule {}

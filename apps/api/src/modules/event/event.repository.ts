import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma.service";
import { ApplyEventDto } from "./dto/apply-event.dto";
import { CreateEventDto } from "./dto/create-event.dto";
import { ListEventQueryDto } from "./dto/list-event-query.dto";

@Injectable()
export class EventRepository {
  constructor(private readonly prisma: PrismaService) {}

  listEvents(artistId: string, query: ListEventQueryDto) {
    return this.prisma.eventPost.findMany({
      where: {
        artistId,
        eventType: query.eventType,
      },
      orderBy: { startsAt: "desc" },
      take: 20,
      skip: query.cursor ? 1 : 0,
      cursor: query.cursor ? { id: query.cursor } : undefined,
    });
  }

  getEvent(eventId: string) {
    return this.prisma.eventPost.findUnique({
      where: { id: eventId },
    });
  }

  createEvent(artistId: string, dto: CreateEventDto) {
    return this.prisma.eventPost.create({
      data: {
        artistId,
        eventType: dto.eventType ?? "OFFLINE",
        title: dto.title,
        body: dto.body,
      },
    });
  }

  applyEvent(eventId: string, dto: ApplyEventDto) {
    return this.prisma.eventParticipant.upsert({
      where: {
        eventId_userId: { eventId, userId: dto.userId },
      },
      create: {
        eventId,
        userId: dto.userId,
        status: "APPLIED",
      },
      update: {
        status: "APPLIED",
      },
    });
  }

  getEventStatus(eventId: string, userId?: string) {
    if (!userId) {
      return Promise.resolve(null);
    }

    return this.prisma.eventParticipant.findUnique({
      where: {
        eventId_userId: { eventId, userId },
      },
    });
  }
}

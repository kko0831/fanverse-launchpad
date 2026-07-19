import { Injectable } from "@nestjs/common";
import { ApplyEventDto } from "./dto/apply-event.dto";
import { CreateEventDto } from "./dto/create-event.dto";
import { ListEventQueryDto } from "./dto/list-event-query.dto";
import { EventRepository } from "./event.repository";

@Injectable()
export class EventService {
  constructor(private readonly eventRepository: EventRepository) {}

  async listEvents(artistId: string, query: ListEventQueryDto) {
    const items = await this.eventRepository.listEvents(artistId, query);
    return {
      ok: true,
      artistId,
      eventType: query.eventType ?? null,
      items,
      nextCursor: items.length > 0 ? items[items.length - 1].id : null,
    };
  }

  async getEvent(artistId: string, eventId: string) {
    const item = await this.eventRepository.getEvent(eventId);
    return {
      ok: !!item,
      artistId,
      eventId,
      item,
    };
  }

  async createEvent(artistId: string, dto: CreateEventDto) {
    const event = await this.eventRepository.createEvent(artistId, dto);
    return {
      ok: true,
      artistId,
      eventId: event.id,
      title: event.title,
    };
  }

  async applyEvent(artistId: string, eventId: string, dto: ApplyEventDto) {
    const result = await this.eventRepository.applyEvent(eventId, dto);
    return {
      ok: true,
      artistId,
      eventId,
      userId: dto.userId,
      appliedAt: result.appliedAt,
    };
  }

  async getEventStatus(artistId: string, eventId: string, userId?: string) {
    const participant = await this.eventRepository.getEventStatus(
      eventId,
      userId,
    );
    return {
      ok: true,
      artistId,
      eventId,
      userId: userId ?? null,
      status: participant?.status ?? "NOT_APPLIED",
    };
  }
}

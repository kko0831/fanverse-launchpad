import { Body, Controller, Get, Param, Post, Query } from "@nestjs/common";
import { ApplyEventDto } from "./dto/apply-event.dto";
import { CreateEventDto } from "./dto/create-event.dto";
import { ListEventQueryDto } from "./dto/list-event-query.dto";
import { EventService } from "./event.service";

@Controller("artists/:artistId/events")
export class EventController {
  constructor(private readonly eventService: EventService) {}

  @Get()
  listEvents(
    @Param("artistId") artistId: string,
    @Query() query: ListEventQueryDto,
  ) {
    return this.eventService.listEvents(artistId, query);
  }

  @Get(":eventId")
  getEvent(
    @Param("artistId") artistId: string,
    @Param("eventId") eventId: string,
  ) {
    return this.eventService.getEvent(artistId, eventId);
  }

  @Post()
  createEvent(
    @Param("artistId") artistId: string,
    @Body() dto: CreateEventDto,
  ) {
    return this.eventService.createEvent(artistId, dto);
  }

  @Post(":eventId/apply")
  applyEvent(
    @Param("artistId") artistId: string,
    @Param("eventId") eventId: string,
    @Body() dto: ApplyEventDto,
  ) {
    return this.eventService.applyEvent(artistId, eventId, dto);
  }

  @Get(":eventId/status")
  getEventStatus(
    @Param("artistId") artistId: string,
    @Param("eventId") eventId: string,
    @Query("userId") userId?: string,
  ) {
    return this.eventService.getEventStatus(artistId, eventId, userId);
  }
}

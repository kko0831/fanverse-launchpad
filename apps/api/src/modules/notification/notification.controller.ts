import { Body, Controller, Get, Param, Post, Query } from "@nestjs/common";
import { ListNotificationQueryDto } from "./dto/list-notification-query.dto";
import { MarkNotificationReadDto } from "./dto/mark-notification-read.dto";
import { NotificationService } from "./notification.service";

@Controller("notifications")
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Get()
  list(@Query() query: ListNotificationQueryDto) {
    return this.notificationService.list(query.userId, query.cursor);
  }

  @Get("unread-count")
  unreadCount(@Query("userId") userId?: string) {
    return this.notificationService.unreadCount(userId);
  }

  @Post(":notificationId/read")
  markRead(
    @Param("notificationId") notificationId: string,
    @Body() dto: MarkNotificationReadDto,
  ) {
    return this.notificationService.markRead(notificationId, dto.userId);
  }
}

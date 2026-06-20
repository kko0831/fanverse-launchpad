import { Body, Controller, Get, Patch, Query } from "@nestjs/common";
import { ChatReadService } from "./chat-read.service";
import { ListInboxQueryDto } from "./dto/list-inbox-query.dto";
import { MarkAsReadDto } from "./dto/mark-as-read.dto";

@Controller("chat-read")
export class ChatReadController {
  constructor(private readonly chatReadService: ChatReadService) {}

  @Get("inbox")
  getInbox(@Query() query: ListInboxQueryDto) {
    return this.chatReadService.getInbox(query.userId, query.cursor);
  }

  @Patch("messages/read")
  markAsRead(@Body() body: MarkAsReadDto) {
    return this.chatReadService.markAsRead(body.userId, body.messageId);
  }

  @Get("unread-count")
  unreadCount(@Query("userId") userId: string) {
    return this.chatReadService.unreadCount(userId);
  }
}

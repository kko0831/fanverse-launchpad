import { Body, Controller, Post } from "@nestjs/common";
import { ChatWriteService } from "./chat-write.service";
import { CreateArtistMessageDto } from "./dto/create-artist-message.dto";
import { PublishArtistMessageDto } from "./dto/publish-artist-message.dto";

@Controller("chat-write")
export class ChatWriteController {
  constructor(private readonly chatWriteService: ChatWriteService) {}

  @Post("messages")
  createMessage(@Body() body: CreateArtistMessageDto) {
    return this.chatWriteService.createMessage(body);
  }

  @Post("messages/publish")
  publishNow(@Body() body: PublishArtistMessageDto) {
    return this.chatWriteService.publishNow(body.messageId, body.artistId);
  }
}

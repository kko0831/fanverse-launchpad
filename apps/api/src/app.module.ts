import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AuthModule } from "./modules/auth/auth.module";
import { ArtistHubModule } from "./modules/artist-hub/artist-hub.module";
import { ChatReadModule } from "./modules/chat-read/chat-read.module";
import { ChatWriteModule } from "./modules/chat-write/chat-write.module";
import { CommerceAdapterModule } from "./modules/commerce-adapter/commerce-adapter.module";
import { ContentModule } from "./modules/content/content.module";
import { EntitlementModule } from "./modules/entitlement/entitlement.module";
import { EventModule } from "./modules/event/event.module";
import { NotificationModule } from "./modules/notification/notification.module";

@Module({
  imports: [
    AuthModule,
    ArtistHubModule,
    ContentModule,
    EventModule,
    NotificationModule,
    CommerceAdapterModule,
    EntitlementModule,
    ChatWriteModule,
    ChatReadModule,
  ],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}

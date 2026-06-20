import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { ChatReadModule } from "./modules/chat-read/chat-read.module";
import { ChatWriteModule } from "./modules/chat-write/chat-write.module";
import { CommerceAdapterModule } from "./modules/commerce-adapter/commerce-adapter.module";
import { EntitlementModule } from "./modules/entitlement/entitlement.module";

@Module({
  imports: [
    CommerceAdapterModule,
    EntitlementModule,
    ChatWriteModule,
    ChatReadModule,
  ],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}

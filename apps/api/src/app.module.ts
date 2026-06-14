import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { CommerceAdapterModule } from "./modules/commerce-adapter/commerce-adapter.module";

@Module({
  imports: [CommerceAdapterModule],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}

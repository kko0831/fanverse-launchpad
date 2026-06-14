import { Module } from "@nestjs/common";
import { WeverseShopAdapter } from "./adapters/weverse-shop.adapter";
import { CommerceAdapterController } from "./commerce-adapter.controller";
import { CommerceAdapterService } from "./commerce-adapter.service";

@Module({
  controllers: [CommerceAdapterController],
  providers: [CommerceAdapterService, WeverseShopAdapter],
  exports: [CommerceAdapterService]
})
export class CommerceAdapterModule {}

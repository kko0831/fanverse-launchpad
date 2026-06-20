import { Module } from "@nestjs/common";
import { BerriesShopAdapter } from "./adapters/berries-shop.adapter";
import { BstageShopAdapter } from "./adapters/bstage-shop.adapter";
import { FanzShopAdapter } from "./adapters/fanz-shop.adapter";
import { WeverseShopAdapter } from "./adapters/weverse-shop.adapter";
import { CommerceAdapterController } from "./commerce-adapter.controller";
import { CommerceAdapterService } from "./commerce-adapter.service";
import { SHOP_ADAPTERS } from "./shop-adapters.token";

@Module({
  controllers: [CommerceAdapterController],
  providers: [
    WeverseShopAdapter,
    BstageShopAdapter,
    FanzShopAdapter,
    BerriesShopAdapter,
    {
      provide: SHOP_ADAPTERS,
      useFactory: (
        weverse: WeverseShopAdapter,
        bstage: BstageShopAdapter,
        fanz: FanzShopAdapter,
        berries: BerriesShopAdapter,
      ) => [weverse, bstage, fanz, berries],
      inject: [
        WeverseShopAdapter,
        BstageShopAdapter,
        FanzShopAdapter,
        BerriesShopAdapter,
      ],
    },
    CommerceAdapterService,
  ],
  exports: [CommerceAdapterService],
})
export class CommerceAdapterModule {}

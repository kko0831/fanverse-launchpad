import { Injectable } from "@nestjs/common";
import {
  CheckoutLinkResult,
  CreateCheckoutLinkInput,
  FetchProductsInput,
  MapWebhookInput,
  ShopDomainEvent,
  ShopProduct,
  VerifyWebhookInput,
} from "../dto/shop-event.dto";
import { ShopAdapter } from "../shop-adapter.interface";

@Injectable()
export class BstageShopAdapter implements ShopAdapter {
  readonly provider = "bstage-shop";

  async fetchProducts(input: FetchProductsInput): Promise<ShopProduct[]> {
    return [
      {
        provider: this.provider,
        providerProductId: "bstage-stub-album-001",
        fandomId: input.fandomId,
        title: "Limited Edition Album",
        price: { amount: 38000, currency: "KRW" },
        inventory: 200,
        updatedAt: new Date().toISOString(),
      },
    ];
  }

  async createCheckoutLink(
    input: CreateCheckoutLinkInput,
  ): Promise<CheckoutLinkResult> {
    const params = new URLSearchParams({
      fandomId: input.fandomId,
      userId: input.userId,
      successUrl: input.successUrl,
      cancelUrl: input.cancelUrl,
    });

    return {
      provider: this.provider,
      checkoutUrl: `https://checkout.bstage.shop/stub?${params.toString()}`,
      expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
    };
  }

  async verifyWebhookSignature(input: VerifyWebhookInput): Promise<boolean> {
    return Boolean(input.signature && input.signature.length > 5);
  }

  async mapWebhookToDomainEvents(
    _input: MapWebhookInput,
  ): Promise<ShopDomainEvent[]> {
    return [
      {
        id: `evt_stub_${Date.now()}`,
        type: "order.created",
        occurredAt: new Date().toISOString(),
        provider: this.provider,
        payload: {
          providerOrderId: "bstage_order_stub_001",
          status: "pending",
        },
      },
    ];
  }
}

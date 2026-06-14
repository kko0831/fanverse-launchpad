import { Injectable } from "@nestjs/common";
import {
  CheckoutLinkResult,
  CreateCheckoutLinkInput,
  FetchProductsInput,
  MapWebhookInput,
  ShopDomainEvent,
  ShopProduct,
  VerifyWebhookInput
} from "../dto/shop-event.dto";
import { ShopAdapter } from "../shop-adapter.interface";

@Injectable()
export class WeverseShopAdapter implements ShopAdapter {
  readonly provider = "weverse-shop";

  async fetchProducts(input: FetchProductsInput): Promise<ShopProduct[]> {
    return [
      {
        provider: this.provider,
        providerProductId: "stub-lightstick-001",
        fandomId: input.fandomId,
        title: "Official Light Stick",
        price: { amount: 52000, currency: "KRW" },
        inventory: 100,
        updatedAt: new Date().toISOString()
      }
    ];
  }

  async createCheckoutLink(input: CreateCheckoutLinkInput): Promise<CheckoutLinkResult> {
    const params = new URLSearchParams({
      fandomId: input.fandomId,
      userId: input.userId,
      successUrl: input.successUrl,
      cancelUrl: input.cancelUrl
    });

    return {
      provider: this.provider,
      checkoutUrl: `https://checkout.weverse.shop/stub?${params.toString()}`,
      expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString()
    };
  }

  async verifyWebhookSignature(input: VerifyWebhookInput): Promise<boolean> {
    return Boolean(input.signature && input.signature.length > 5);
  }

  async mapWebhookToDomainEvents(_input: MapWebhookInput): Promise<ShopDomainEvent[]> {
    return [
      {
        id: `evt_stub_${Date.now()}`,
        type: "order.updated",
        occurredAt: new Date().toISOString(),
        provider: this.provider,
        payload: {
          providerOrderId: "order_stub_001",
          status: "paid"
        }
      }
    ];
  }
}

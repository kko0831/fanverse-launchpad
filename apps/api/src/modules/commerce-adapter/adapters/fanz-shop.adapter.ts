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
export class FanzShopAdapter implements ShopAdapter {
  readonly provider = "fanz-shop";

  async fetchProducts(input: FetchProductsInput): Promise<ShopProduct[]> {
    return [
      {
        provider: this.provider,
        providerProductId: "fanz-stub-photocard-001",
        fandomId: input.fandomId,
        title: "Official Photocard Set",
        price: { amount: 15000, currency: "KRW" },
        inventory: 500,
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
      checkoutUrl: `https://checkout.fanz.shop/stub?${params.toString()}`,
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
        type: "product.updated",
        occurredAt: new Date().toISOString(),
        provider: this.provider,
        payload: {
          providerProductId: "fanz-stub-photocard-001",
          inventory: 499,
        },
      },
    ];
  }
}

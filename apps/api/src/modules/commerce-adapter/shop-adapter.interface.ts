import {
  CheckoutLinkResult,
  CreateCheckoutLinkInput,
  FetchProductsInput,
  MapWebhookInput,
  ShopDomainEvent,
  ShopProduct,
  VerifyWebhookInput
} from "./dto/shop-event.dto";

export interface ShopAdapter {
  readonly provider: string;

  fetchProducts(input: FetchProductsInput): Promise<ShopProduct[]>;
  createCheckoutLink(input: CreateCheckoutLinkInput): Promise<CheckoutLinkResult>;
  verifyWebhookSignature(input: VerifyWebhookInput): Promise<boolean>;
  mapWebhookToDomainEvents(input: MapWebhookInput): Promise<ShopDomainEvent[]>;
}

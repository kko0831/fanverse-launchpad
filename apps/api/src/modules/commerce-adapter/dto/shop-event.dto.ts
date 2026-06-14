export type ShopEventType = "product.updated" | "order.created" | "order.updated";

export interface ShopDomainEvent {
  id: string;
  type: ShopEventType;
  occurredAt: string;
  provider: string;
  payload: Record<string, unknown>;
}

export interface ShopProduct {
  provider: string;
  providerProductId: string;
  fandomId: string;
  title: string;
  description?: string;
  price: {
    amount: number;
    currency: string;
  };
  inventory?: number;
  imageUrl?: string;
  updatedAt: string;
}

export interface FetchProductsInput {
  fandomId: string;
  cursor?: string;
  limit?: number;
}

export interface CreateCheckoutLinkInput {
  fandomId: string;
  userId: string;
  providerProductIds: string[];
  successUrl: string;
  cancelUrl: string;
}

export interface CheckoutLinkResult {
  provider: string;
  checkoutUrl: string;
  expiresAt?: string;
}

export interface VerifyWebhookInput {
  rawBody: string;
  signature?: string;
  headers: Record<string, string | string[] | undefined>;
}

export interface MapWebhookInput {
  rawBody: string;
  headers: Record<string, string | string[] | undefined>;
}

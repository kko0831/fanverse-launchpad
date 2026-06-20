import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import {
  CreateCheckoutLinkInput,
  FetchProductsInput,
  MapWebhookInput,
  VerifyWebhookInput,
} from "./dto/shop-event.dto";
import { ShopAdapter } from "./shop-adapter.interface";
import { SHOP_ADAPTERS } from "./shop-adapters.token";

@Injectable()
export class CommerceAdapterService {
  private readonly adapterMap: Record<string, ShopAdapter>;

  constructor(@Inject(SHOP_ADAPTERS) adapters: ShopAdapter[]) {
    this.adapterMap = Object.fromEntries(adapters.map((a) => [a.provider, a]));
  }

  private getAdapter(provider: string): ShopAdapter {
    const adapter = this.adapterMap[provider];
    if (!adapter) {
      throw new NotFoundException(
        `No shop adapter found for provider: ${provider}`,
      );
    }
    return adapter;
  }

  async fetchProducts(provider: string, input: FetchProductsInput) {
    return this.getAdapter(provider).fetchProducts(input);
  }

  async createCheckoutLink(provider: string, input: CreateCheckoutLinkInput) {
    return this.getAdapter(provider).createCheckoutLink(input);
  }

  async handleWebhook(
    provider: string,
    verifyInput: VerifyWebhookInput,
    mapInput: MapWebhookInput,
  ) {
    const adapter = this.getAdapter(provider);
    const verified = await adapter.verifyWebhookSignature(verifyInput);
    if (!verified) {
      return { verified: false, events: [] };
    }
    const events = await adapter.mapWebhookToDomainEvents(mapInput);
    return { verified: true, events };
  }

  listProviders() {
    return Object.keys(this.adapterMap);
  }
}

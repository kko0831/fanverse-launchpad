import { Injectable, NotFoundException } from "@nestjs/common";
import { WeverseShopAdapter } from "./adapters/weverse-shop.adapter";
import {
  CreateCheckoutLinkInput,
  FetchProductsInput,
  MapWebhookInput,
  VerifyWebhookInput
} from "./dto/shop-event.dto";

@Injectable()
export class CommerceAdapterService {
  private readonly adapters: Record<string, WeverseShopAdapter>;

  constructor(private readonly weverseShopAdapter: WeverseShopAdapter) {
    this.adapters = {
      [weverseShopAdapter.provider]: weverseShopAdapter
    };
  }

  private getAdapter(provider: string) {
    const adapter = this.adapters[provider];
    if (!adapter) {
      throw new NotFoundException(`No shop adapter found for provider: ${provider}`);
    }
    return adapter;
  }

  async fetchProducts(provider: string, input: FetchProductsInput) {
    return this.getAdapter(provider).fetchProducts(input);
  }

  async createCheckoutLink(provider: string, input: CreateCheckoutLinkInput) {
    return this.getAdapter(provider).createCheckoutLink(input);
  }

  async handleWebhook(provider: string, verifyInput: VerifyWebhookInput, mapInput: MapWebhookInput) {
    const adapter = this.getAdapter(provider);
    const verified = await adapter.verifyWebhookSignature(verifyInput);
    if (!verified) {
      return { verified: false, events: [] };
    }
    const events = await adapter.mapWebhookToDomainEvents(mapInput);
    return { verified: true, events };
  }

  listProviders() {
    return Object.keys(this.adapters);
  }
}

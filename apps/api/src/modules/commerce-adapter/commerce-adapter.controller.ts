import { Body, Controller, Get, Param, Post, Query, Req } from "@nestjs/common";
import { Request } from "express";
import { CommerceAdapterService } from "./commerce-adapter.service";

@Controller("commerce")
export class CommerceAdapterController {
  constructor(private readonly commerceAdapterService: CommerceAdapterService) {}

  @Get("providers")
  getProviders() {
    return { providers: this.commerceAdapterService.listProviders() };
  }

  @Get("products")
  getProducts(@Query("provider") provider: string, @Query("fandomId") fandomId: string) {
    return this.commerceAdapterService.fetchProducts(provider, { fandomId });
  }

  @Post("checkout-link")
  createCheckoutLink(
    @Body()
    body: {
      provider: string;
      fandomId: string;
      userId: string;
      providerProductIds: string[];
      successUrl: string;
      cancelUrl: string;
    }
  ) {
    const { provider, ...input } = body;
    return this.commerceAdapterService.createCheckoutLink(provider, input);
  }

  @Post("webhooks/:provider")
  async handleWebhook(@Param("provider") provider: string, @Req() req: Request, @Body() body: unknown) {
    const rawBody = JSON.stringify(body ?? {});
    const signature = req.headers["x-shop-signature"] as string | undefined;
    return this.commerceAdapterService.handleWebhook(
      provider,
      { rawBody, signature, headers: req.headers },
      { rawBody, headers: req.headers }
    );
  }
}

import { Controller, Get } from "@nestjs/common";
import { platformSummary } from "@fanverse/types";

@Controller()
export class AppController {
  @Get("health")
  health() {
    return {
      status: "ok",
      service: "fanverse-api"
    };
  }

  @Get("summary")
  summary() {
    return platformSummary;
  }
}

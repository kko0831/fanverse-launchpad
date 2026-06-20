import { Body, Controller, Delete, Get, Post, Query } from "@nestjs/common";
import { SelectArtistDto } from "./dto/select-artist.dto";
import { UnselectArtistDto } from "./dto/unselect-artist.dto";
import { EntitlementService } from "./entitlement.service";

@Controller("entitlement")
export class EntitlementController {
  constructor(private readonly entitlementService: EntitlementService) {}

  @Get("summary")
  getSummary(@Query("userId") userId: string) {
    return this.entitlementService.getSummary(userId);
  }

  @Post("select-artist")
  selectArtist(@Body() body: SelectArtistDto) {
    return this.entitlementService.selectArtist(body.userId, body.artistId);
  }

  @Delete("select-artist")
  unselectArtist(@Body() body: UnselectArtistDto) {
    return this.entitlementService.unselectArtist(body.userId, body.artistId);
  }
}

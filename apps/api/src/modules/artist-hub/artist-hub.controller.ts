import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from "@nestjs/common";
import { ArtistHubService } from "./artist-hub.service";
import { SelectArtistDto } from "./dto/select-artist.dto";
import { UnselectArtistDto } from "./dto/unselect-artist.dto";

@Controller("artists")
export class ArtistHubController {
  constructor(private readonly artistHubService: ArtistHubService) {}

  @Get()
  listArtists() {
    return this.artistHubService.listArtists();
  }

  @Get(":artistId")
  getArtist(@Param("artistId") artistId: string) {
    return this.artistHubService.getArtist(artistId);
  }

  @Get(":artistId/page")
  getArtistPage(@Param("artistId") artistId: string) {
    return this.artistHubService.getArtistPage(artistId);
  }

  @Post(":artistId/select")
  selectArtist(
    @Param("artistId") artistId: string,
    @Body() dto: SelectArtistDto,
  ) {
    return this.artistHubService.selectArtist(artistId, dto.userId);
  }

  @Delete(":artistId/select")
  unselectArtist(
    @Param("artistId") artistId: string,
    @Body() dto: UnselectArtistDto,
  ) {
    return this.artistHubService.unselectArtist(artistId, dto.userId);
  }

  @Get(":artistId/summary")
  getSummary(
    @Param("artistId") artistId: string,
    @Query("userId") userId?: string,
  ) {
    return this.artistHubService.getSummary(artistId, userId);
  }
}

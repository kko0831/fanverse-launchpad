import { IsString } from "class-validator";

export class SelectArtistDto {
  @IsString()
  userId!: string;

  @IsString()
  artistId!: string;
}

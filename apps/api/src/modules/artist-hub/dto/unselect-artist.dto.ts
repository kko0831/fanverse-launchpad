import { IsString } from "class-validator";

export class UnselectArtistDto {
  @IsString()
  userId!: string;
}

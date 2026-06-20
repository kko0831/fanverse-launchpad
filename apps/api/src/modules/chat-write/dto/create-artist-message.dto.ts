import { IsOptional, IsString } from "class-validator";

export class CreateArtistMessageDto {
  @IsString()
  artistId!: string;

  @IsString()
  fandomId!: string;

  @IsString()
  body!: string;

  @IsOptional()
  @IsString()
  scheduledAt?: string;
}

import { IsString } from "class-validator";

export class PublishArtistMessageDto {
  @IsString()
  messageId!: string;

  @IsString()
  artistId!: string;
}

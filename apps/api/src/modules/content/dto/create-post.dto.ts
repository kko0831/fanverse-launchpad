import { IsString } from "class-validator";

export class CreatePostDto {
  @IsString()
  body!: string;

  @IsString()
  authorType!: string;

  @IsString()
  authorUserId!: string;
}

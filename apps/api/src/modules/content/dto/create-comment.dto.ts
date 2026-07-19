import { IsString } from "class-validator";

export class CreateCommentDto {
  @IsString()
  authorUserId!: string;

  @IsString()
  body!: string;
}

import { IsString } from "class-validator";

export class MarkAsReadDto {
  @IsString()
  userId!: string;

  @IsString()
  messageId!: string;
}

import { IsString } from "class-validator";

export class MarkNotificationReadDto {
  @IsString()
  userId!: string;
}

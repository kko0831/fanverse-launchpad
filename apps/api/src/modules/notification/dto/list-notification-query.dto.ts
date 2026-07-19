import { IsOptional, IsString } from "class-validator";

export class ListNotificationQueryDto {
  @IsOptional()
  @IsString()
  userId?: string;

  @IsOptional()
  @IsString()
  cursor?: string;
}

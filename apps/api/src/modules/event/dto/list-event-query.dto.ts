import { IsOptional, IsString } from "class-validator";

export class ListEventQueryDto {
  @IsOptional()
  @IsString()
  cursor?: string;

  @IsOptional()
  @IsString()
  eventType?: string;
}

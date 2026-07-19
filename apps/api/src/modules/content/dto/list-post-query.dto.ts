import { IsOptional, IsString } from "class-validator";

export class ListPostQueryDto {
  @IsOptional()
  @IsString()
  cursor?: string;
}

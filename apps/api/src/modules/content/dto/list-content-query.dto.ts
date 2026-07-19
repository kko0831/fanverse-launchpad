import { IsOptional, IsString } from "class-validator";

export class ListContentQueryDto {
  @IsOptional()
  @IsString()
  cursor?: string;

  @IsOptional()
  @IsString()
  contentType?: string;
}

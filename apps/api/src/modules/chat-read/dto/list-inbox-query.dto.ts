import { IsOptional, IsString } from "class-validator";

export class ListInboxQueryDto {
  @IsString()
  userId!: string;

  @IsOptional()
  @IsString()
  cursor?: string;
}

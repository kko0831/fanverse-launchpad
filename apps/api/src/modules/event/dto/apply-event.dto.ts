import { IsString } from "class-validator";

export class ApplyEventDto {
  @IsString()
  userId!: string;
}

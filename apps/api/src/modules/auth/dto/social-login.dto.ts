import { IsIn, IsString } from "class-validator";

export class SocialLoginDto {
  @IsString()
  @IsIn(["google", "apple", "kakao"])
  provider!: "google" | "apple" | "kakao";

  @IsString()
  providerToken!: string;
}

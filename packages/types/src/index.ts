export type CoreExperience = "community" | "artist-message" | "membership-payment";

export interface PlatformSummary {
  productName: string;
  mission: string;
  coreExperiences: CoreExperience[];
  initialFandomCount: number;
  launchTargets: Array<"web" | "mobile" | "admin-console">;
}

export const platformSummary: PlatformSummary = {
  productName: "Fanverse",
  mission: "하나의 팬덤 MVP로 리텐션과 결제 전환을 검증한다.",
  coreExperiences: ["community", "artist-message", "membership-payment"],
  initialFandomCount: 1,
  launchTargets: ["web", "mobile", "admin-console"]
};

export interface MembershipPlan {
  id: string;
  fandomId: string;
  name: string;
  priceKRW: number;
  billingCycle: "monthly";
}

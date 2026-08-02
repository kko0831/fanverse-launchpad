export type CoreExperience = "community" | "artist-message" | "membership-payment";
export interface PlatformSummary {
    productName: string;
    mission: string;
    coreExperiences: CoreExperience[];
    initialFandomCount: number;
    launchTargets: Array<"web" | "mobile" | "admin-console">;
}
export declare const platformSummary: PlatformSummary;
export interface MembershipPlan {
    id: string;
    fandomId: string;
    name: string;
    priceKRW: number;
    billingCycle: "monthly";
}

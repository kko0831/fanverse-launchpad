export class EntitlementSummaryDto {
  userId!: string;
  planId!: string | null;
  slotsTotal!: number;
  slotsUsed!: number;
  selectedArtistIds!: string[];
  subscriptionStatus!: "ACTIVE" | "PAST_DUE" | "CANCELED" | "NONE";
}

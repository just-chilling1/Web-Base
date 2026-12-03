export const offers = {
  exclusiveOffer1: "",
  exclusiveOffer2: "",
  exclusiveOffer3: "",
  videoWithdrawUrl: "",
} as const;

export interface ExclusiveOffer {
  title: string;
  href: string;
  subtitle?: string;
  enabled?: boolean;
}

/** Exclusive offer placements are removed from the Web Base member experience. */
export const exclusiveOffersEnabled = false;

export function getExclusiveOffers(): ExclusiveOffer[] {
  return [];
}

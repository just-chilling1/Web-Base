import { brand } from "./brand.config";

/** Promotional welcome popups are disabled in Web Base. */
export const welcomePopup = {
  enabled: false,
  heading: "",
  body: `Welcome to ${brand.productName}.`,
  ctaLabel: "",
  ctaUrl: "",
  vturb: {
    playerId: "",
    scriptSrc: "",
  },
} as const;

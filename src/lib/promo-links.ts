import { welcomePopup as welcomePopupConfig } from "@/config/welcome-popup.config";
import type { ExclusiveOffer } from "@/config/offers.config";

export const DEFAULT_SCALE_TRAINING_URL = "";
export const DEFAULT_EXTERNAL_TRAINING_TITLE = "";
export const DEFAULT_EXTERNAL_TRAINING_CTA = "";
export const DEFAULT_EXTERNAL_TRAINING_BODY = "";
export const DEFAULT_SCALE_TRAINING_TITLE = "";
export const DEFAULT_SCALE_TRAINING_CTA = "";
export const DEFAULT_VIDEO_WITHDRAW_CTA = "";
export const DEFAULT_SUPPORT_UPSELL_CTA = "";
export const DEFAULT_WELCOME_POPUP_CTA_NOTE = "";

/** Post-login welcome video popup (heading, copy, Vturb player, CTA). */
export interface WelcomePopupSettings {
  enabled: boolean;
  heading: string;
  body: string;
  ctaLabel: string;
  ctaUrl: string;
  /** Small helper line under the CTA button. Blank hides it. */
  ctaNote: string;
  vturbPlayerId: string;
  vturbScriptSrc: string;
}

/** Catalog item ids that can be hidden via site_promo_settings.hidden_items (not welcome popup). */
export const HIDEABLE_PROMO_ITEM_IDS = [
  "banner-training",
  "banner-video-withdraw",
  "banner-scale",
  "other-support-upsell",
] as const;

export type HideablePromoItemId = (typeof HIDEABLE_PROMO_ITEM_IDS)[number];

export interface PromoLinksSettings {
  exclusiveOffersEnabled: boolean;
  exclusiveOffers: ExclusiveOffer[];
  externalTrainingUrl: string;
  externalTrainingTitle: string;
  /** Longer message for the dashboard bonus / training card. */
  externalTrainingBody: string;
  externalTrainingCtaLabel: string;
  /** CTA label on the support "message sent" upsell (URL = externalTrainingUrl). */
  supportUpsellCtaLabel: string;
  videoWithdrawUrl: string;
  videoWithdrawCtaLabel: string;
  scaleTrainingUrl: string;
  scaleTrainingTitle: string;
  scaleTrainingCtaLabel: string;
  welcomePopup: WelcomePopupSettings;
  /** Banner/other catalog ids with Show-to-members unchecked. */
  hiddenItems: string[];
}

export function getDefaultWelcomePopup(): WelcomePopupSettings {
  return {
    enabled: welcomePopupConfig.enabled,
    heading: welcomePopupConfig.heading,
    body: welcomePopupConfig.body,
    ctaLabel: welcomePopupConfig.ctaLabel,
    ctaUrl: welcomePopupConfig.ctaUrl,
    ctaNote: DEFAULT_WELCOME_POPUP_CTA_NOTE,
    vturbPlayerId: welcomePopupConfig.vturb.playerId,
    vturbScriptSrc: welcomePopupConfig.vturb.scriptSrc,
  };
}

export function getDefaultPromoLinks(): PromoLinksSettings {
  return {
    exclusiveOffersEnabled: false,
    exclusiveOffers: [],
    externalTrainingUrl: "",
    externalTrainingTitle: DEFAULT_EXTERNAL_TRAINING_TITLE,
    externalTrainingBody: DEFAULT_EXTERNAL_TRAINING_BODY,
    externalTrainingCtaLabel: DEFAULT_EXTERNAL_TRAINING_CTA,
    supportUpsellCtaLabel: DEFAULT_SUPPORT_UPSELL_CTA,
    videoWithdrawUrl: "",
    videoWithdrawCtaLabel: DEFAULT_VIDEO_WITHDRAW_CTA,
    scaleTrainingUrl: DEFAULT_SCALE_TRAINING_URL,
    scaleTrainingTitle: DEFAULT_SCALE_TRAINING_TITLE,
    scaleTrainingCtaLabel: DEFAULT_SCALE_TRAINING_CTA,
    welcomePopup: getDefaultWelcomePopup(),
    hiddenItems: [...HIDEABLE_PROMO_ITEM_IDS],
  };
}

export function isPromoItemVisible(_settings: PromoLinksSettings, _id: string): boolean {
  return false;
}

export function getVisibleExclusiveOffers(settings: PromoLinksSettings): ExclusiveOffer[] {
  if (!settings.exclusiveOffersEnabled) return [];
  return settings.exclusiveOffers.filter(
    (o) => o.enabled !== false && o.title.trim() && o.href.trim()
  );
}

const HTTPS_URL_PATTERN = /^https:\/\/.+/i;

export function isValidPromoUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (!HTTPS_URL_PATTERN.test(trimmed)) return false;
  try {
    new URL(trimmed);
    return true;
  } catch {
    return false;
  }
}

function readText(value: unknown, fallback: string): string {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  return trimmed || fallback;
}

/** Like readText but an explicit empty string is preserved (used for optional copy). */
function readOptionalText(value: unknown, fallback: string): string {
  if (typeof value !== "string") return fallback;
  return value.trim();
}

/**
 * Normalises an untrusted welcome popup payload (DB jsonb or request body)
 * into a complete WelcomePopupSettings, falling back to config defaults.
 */
export function parseWelcomePopup(
  value: unknown,
  defaults: WelcomePopupSettings = getDefaultWelcomePopup()
): WelcomePopupSettings {
  if (!value || typeof value !== "object") return defaults;
  const raw = value as Record<string, unknown>;
  return {
    enabled: typeof raw.enabled === "boolean" ? raw.enabled : defaults.enabled,
    heading: readText(raw.heading, defaults.heading),
    body: readText(raw.body, defaults.body),
    ctaLabel: readText(raw.ctaLabel, defaults.ctaLabel),
    ctaUrl: readText(raw.ctaUrl, defaults.ctaUrl),
    ctaNote: readOptionalText(raw.ctaNote, defaults.ctaNote),
    vturbPlayerId: readText(raw.vturbPlayerId, defaults.vturbPlayerId),
    vturbScriptSrc: readText(raw.vturbScriptSrc, defaults.vturbScriptSrc),
  };
}

export interface PromoLinksRow {
  id: number;
  exclusive_offers_enabled: boolean;
  exclusive_offers: ExclusiveOffer[];
  external_training_url: string;
  external_training_title?: string | null;
  external_training_body?: string | null;
  external_training_cta_label?: string | null;
  support_upsell_cta_label?: string | null;
  video_withdraw_url: string;
  video_withdraw_cta_label?: string | null;
  scale_training_url: string;
  scale_training_title?: string | null;
  scale_training_cta_label?: string | null;
  welcome_popup?: Partial<WelcomePopupSettings> | null;
  hidden_items?: string[] | null;
  updated_at?: string;
}

export function rowToPromoLinks(_row: PromoLinksRow | null | undefined): PromoLinksSettings {
  return getDefaultPromoLinks();
}

function trimWelcomePopup(popup: WelcomePopupSettings): WelcomePopupSettings {
  return {
    enabled: popup.enabled,
    heading: popup.heading.trim(),
    body: popup.body.trim(),
    ctaLabel: popup.ctaLabel.trim(),
    ctaUrl: popup.ctaUrl.trim(),
    ctaNote: popup.ctaNote.trim(),
    vturbPlayerId: popup.vturbPlayerId.trim(),
    vturbScriptSrc: popup.vturbScriptSrc.trim(),
  };
}

export function promoLinksToRow(settings: PromoLinksSettings): Omit<PromoLinksRow, "id" | "updated_at"> {
  return {
    exclusive_offers_enabled: settings.exclusiveOffersEnabled,
    exclusive_offers: settings.exclusiveOffers.map((offer) => ({
      title: offer.title,
      href: offer.href,
      subtitle: offer.subtitle,
      enabled: offer.enabled !== false,
    })),
    external_training_url: settings.externalTrainingUrl.trim(),
    external_training_title: settings.externalTrainingTitle.trim(),
    external_training_body: settings.externalTrainingBody.trim(),
    external_training_cta_label: settings.externalTrainingCtaLabel.trim(),
    support_upsell_cta_label: settings.supportUpsellCtaLabel.trim(),
    video_withdraw_url: settings.videoWithdrawUrl.trim(),
    video_withdraw_cta_label: settings.videoWithdrawCtaLabel.trim(),
    scale_training_url: settings.scaleTrainingUrl.trim(),
    scale_training_title: settings.scaleTrainingTitle.trim(),
    scale_training_cta_label: settings.scaleTrainingCtaLabel.trim(),
    welcome_popup: trimWelcomePopup(settings.welcomePopup),
    hidden_items: settings.hiddenItems,
  };
}

export function validatePromoLinksSettings(settings: PromoLinksSettings): string | null {
  const hidden = new Set(settings.hiddenItems);

  if (!hidden.has("banner-training")) {
    if (!isValidPromoUrl(settings.externalTrainingUrl)) {
      return "Free member training URL must be a valid https:// link.";
    }
    if (!settings.externalTrainingTitle.trim()) {
      return "Training & banners needs headline text.";
    }
    if (!settings.externalTrainingCtaLabel.trim()) {
      return "Training & banners needs button text.";
    }
  }
  if (!hidden.has("other-support-upsell") && !settings.supportUpsellCtaLabel.trim()) {
    return "Support upsell needs button text.";
  }
  if (!hidden.has("banner-video-withdraw")) {
    if (!isValidPromoUrl(settings.videoWithdrawUrl)) {
      return "Video overlay withdraw URL must be a valid https:// link.";
    }
    if (!settings.videoWithdrawCtaLabel.trim()) {
      return "Video overlay withdraw needs button text.";
    }
  }
  if (!hidden.has("banner-scale")) {
    if (!isValidPromoUrl(settings.scaleTrainingUrl)) {
      return "Scale Training URL must be a valid https:// link.";
    }
    if (!settings.scaleTrainingTitle.trim()) {
      return "Scale Training needs headline text.";
    }
    if (!settings.scaleTrainingCtaLabel.trim()) {
      return "Scale Training needs button text.";
    }
  }

  for (let i = 0; i < settings.exclusiveOffers.length; i++) {
    const offer = settings.exclusiveOffers[i];
    if (offer.enabled === false) continue;
    if (!offer.title.trim()) {
      return `Exclusive offer ${i + 1} needs a title.`;
    }
    if (!isValidPromoUrl(offer.href)) {
      return `Exclusive offer ${i + 1} URL must be a valid https:// link.`;
    }
  }

  const popup = settings.welcomePopup;
  if (popup.enabled) {
    if (!popup.heading.trim()) {
      return "Welcome popup needs a heading.";
    }
    if (!popup.body.trim()) {
      return "Welcome popup needs body text.";
    }
    if (!popup.ctaLabel.trim()) {
      return "Welcome popup needs button text.";
    }
    if (!isValidPromoUrl(popup.ctaUrl)) {
      return "Welcome popup CTA URL must be a valid https:// link.";
    }
    if (!popup.vturbPlayerId.trim()) {
      return "Welcome popup needs a Vturb player ID.";
    }
    if (!isValidPromoUrl(popup.vturbScriptSrc)) {
      return "Welcome popup Vturb script URL must be a valid https:// link.";
    }
  }

  return null;
}

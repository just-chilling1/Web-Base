import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  getDefaultPromoLinks,
  isPromoItemVisible,
  isValidPromoUrl,
  parseWelcomePopup,
  rowToPromoLinks,
  validatePromoLinksSettings,
} from "./promo-links";

describe("promo-links", () => {
  it("accepts valid https URLs", () => {
    assert.equal(isValidPromoUrl("https://example.com/path"), true);
    assert.equal(isValidPromoUrl("http://example.com"), false);
    assert.equal(isValidPromoUrl("not-a-url"), false);
  });

  it("disables all promotional placements and exclusive offers by default", () => {
    const settings = getDefaultPromoLinks();
    assert.equal(settings.exclusiveOffersEnabled, false);
    assert.deepEqual(settings.exclusiveOffers, []);
    assert.equal(settings.externalTrainingUrl, "");
    assert.equal(settings.videoWithdrawUrl, "");
    assert.equal(settings.scaleTrainingUrl, "");
    assert.equal(settings.welcomePopup.enabled, false);
    assert.equal(validatePromoLinksSettings(settings), null);
    assert.equal(isPromoItemVisible(settings, "banner-training"), false);
    assert.equal(isPromoItemVisible(settings, "banner-scale"), false);
  });

  it("does not restore promotions from legacy persisted settings", () => {
    const defaults = getDefaultPromoLinks();
    const settings = rowToPromoLinks({
      id: 1,
      exclusive_offers_enabled: true,
      exclusive_offers: [{ title: "Offer", href: "https://example.com/offer" }],
      external_training_url: "https://example.com/train",
      video_withdraw_url: "https://example.com/withdraw",
      scale_training_url: "https://example.com/scale",
      welcome_popup: {
        enabled: true,
        heading: "Offer",
        ctaUrl: "https://example.com/offer",
      },
    });

    assert.deepEqual(settings, defaults);
    assert.equal(settings.exclusiveOffersEnabled, false);
    assert.equal(settings.welcomePopup.enabled, false);
  });

  it("keeps the welcome-popup parser safe for legacy payloads", () => {
    const defaults = getDefaultPromoLinks();
    const parsed = parseWelcomePopup({ enabled: false, ctaUrl: "https://example.com/x" });
    assert.equal(parsed.enabled, false);
    assert.equal(parsed.ctaUrl, "https://example.com/x");
    assert.equal(parsed.heading, defaults.welcomePopup.heading);
    assert.equal(parsed.vturbPlayerId, defaults.welcomePopup.vturbPlayerId);
  });
});

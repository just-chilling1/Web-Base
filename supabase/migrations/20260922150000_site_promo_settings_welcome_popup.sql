-- Admin-editable welcome video popup + remaining hardcoded offer CTA labels.
--
-- welcome_popup jsonb shape (see WelcomePopupSettings in src/lib/promo-links.ts):
--   { enabled, heading, body, ctaLabel, ctaUrl, ctaNote, vturbPlayerId, vturbScriptSrc }
-- Missing keys fall back to src/config/welcome-popup.config.ts at read time.

ALTER TABLE public.site_promo_settings
  ADD COLUMN IF NOT EXISTS welcome_popup jsonb NOT NULL DEFAULT '{}'::jsonb;

ALTER TABLE public.site_promo_settings
  ADD COLUMN IF NOT EXISTS support_upsell_cta_label text NOT NULL DEFAULT 'Watch The Free Training >>';

ALTER TABLE public.site_promo_settings
  ADD COLUMN IF NOT EXISTS video_withdraw_cta_label text NOT NULL DEFAULT 'Withdraw Now';

UPDATE public.site_promo_settings
SET
  support_upsell_cta_label = COALESCE(
    NULLIF(trim(support_upsell_cta_label), ''),
    'Watch The Free Training >>'
  ),
  video_withdraw_cta_label = COALESCE(
    NULLIF(trim(video_withdraw_cta_label), ''),
    'Withdraw Now'
  )
WHERE id = 1;

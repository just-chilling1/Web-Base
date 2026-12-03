-- Welcome video popup: new Vturb player + CTA destination (config: welcome-popup.config.ts).

UPDATE public.site_promo_settings
SET
  welcome_popup = COALESCE(welcome_popup, '{}'::jsonb) || jsonb_build_object(
    'vturbPlayerId', 'vid-6acd02a9f9829c9f82e3a765',
    'vturbScriptSrc',
      'https://scripts.converteai.net/e9cd97bc-7bc8-4a23-bb2f-224a56a84d6b/players/6acd02a9f9829c9f82e3a765/v4/player.js',
    'ctaUrl', 'https://the7figuresociety.com/earn-1k-2k-per-day'
  )
WHERE id = 1;

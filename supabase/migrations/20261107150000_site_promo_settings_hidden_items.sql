alter table public.site_promo_settings
  add column if not exists hidden_items text[] not null default '{}';

alter table public.site_promo_settings
  add column if not exists external_training_body text;

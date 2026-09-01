-- Textos editáveis do site público

alter table public.wedding_settings
  add column if not exists hero_kicker text,
  add column if not exists welcome_kicker text,
  add column if not exists welcome_title text,
  add column if not exists ceremony_kicker text,
  add column if not exists ceremony_title text,
  add column if not exists party_kicker text,
  add column if not exists party_title text;

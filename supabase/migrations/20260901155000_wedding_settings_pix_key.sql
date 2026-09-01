-- Chave PIX do casal para a lista de presentes

alter table public.wedding_settings
  add column if not exists pix_key text;

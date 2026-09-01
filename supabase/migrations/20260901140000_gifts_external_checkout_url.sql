-- Lista de presentes com link externo (remove Asaas/pedidos)

alter table public.gifts
  add column if not exists checkout_url text;

alter table public.gift_contributions
  drop column if exists asaas_payment_id,
  drop column if exists order_id;

alter table public.wedding_settings
  drop column if exists gifts_thank_you;

drop table if exists public.gift_order_items cascade;
drop table if exists public.gift_orders cascade;

drop type if exists public.gift_order_status;
drop type if exists public.gift_billing_type;

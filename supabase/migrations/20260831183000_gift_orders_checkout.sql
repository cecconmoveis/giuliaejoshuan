-- Pedidos de presentes (Asaas)

do $$ begin
  create type public.gift_order_status as enum (
    'pending',
    'awaiting_payment',
    'completed',
    'failed',
    'expired'
  );
exception
  when duplicate_object then null;
end $$;

do $$ begin
  create type public.gift_billing_type as enum ('pix', 'credit_card');
exception
  when duplicate_object then null;
end $$;

alter table public.wedding_settings
  add column if not exists gifts_thank_you text;

create table if not exists public.gift_orders (
  id uuid primary key default gen_random_uuid(),
  wedding_id uuid not null references public.weddings (id) on delete cascade,
  guest_name text not null,
  guest_email text not null,
  guest_cpf text not null,
  amount numeric(12, 2) not null check (amount > 0),
  billing_type public.gift_billing_type not null,
  status public.gift_order_status not null default 'pending',
  asaas_customer_id text,
  asaas_payment_id text unique,
  asaas_invoice_url text,
  pix_payload text,
  pix_qr_base64 text,
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists gift_orders_wedding_id_idx on public.gift_orders (wedding_id);
create index if not exists gift_orders_asaas_payment_id_idx on public.gift_orders (asaas_payment_id);

drop trigger if exists gift_orders_set_updated_at on public.gift_orders;
create trigger gift_orders_set_updated_at
  before update on public.gift_orders
  for each row execute function public.set_updated_at();

create table if not exists public.gift_order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.gift_orders (id) on delete cascade,
  gift_id uuid references public.gifts (id) on delete set null,
  name text not null,
  unit_price numeric(12, 2) not null check (unit_price >= 0),
  quantity integer not null default 1 check (quantity > 0),
  created_at timestamptz not null default now()
);

create index if not exists gift_order_items_order_id_idx on public.gift_order_items (order_id);
create index if not exists gift_order_items_gift_id_idx on public.gift_order_items (gift_id);

alter table public.gift_contributions
  add column if not exists order_id uuid references public.gift_orders (id) on delete set null,
  add column if not exists asaas_payment_id text;

create index if not exists gift_contributions_order_id_idx on public.gift_contributions (order_id);

alter table public.gift_orders enable row level security;
alter table public.gift_order_items enable row level security;

drop policy if exists "gift_contributions_public_insert" on public.gift_contributions;

drop policy if exists "gift_orders_owner_select" on public.gift_orders;
create policy "gift_orders_owner_select"
  on public.gift_orders for select
  to authenticated
  using (public.is_wedding_owner(wedding_id));

drop policy if exists "gift_order_items_owner_select" on public.gift_order_items;
create policy "gift_order_items_owner_select"
  on public.gift_order_items for select
  to authenticated
  using (
    exists (
      select 1 from public.gift_orders o
      where o.id = order_id
        and public.is_wedding_owner(o.wedding_id)
    )
  );

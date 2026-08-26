-- Nuptia — schema inicial, RLS, storage e temas
-- Multi-tenant: cada casamento é um espaço isolado.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------

do $$ begin
  create type public.wedding_status as enum ('draft', 'published');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.guest_status as enum ('pending', 'confirmed', 'declined');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.rsvp_response as enum ('confirmed', 'declined', 'pending');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.contribution_status as enum ('pending', 'completed', 'cancelled');
exception when duplicate_object then null;
end $$;

-- ---------------------------------------------------------------------------
-- Helpers
-- ---------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- profiles
-- ---------------------------------------------------------------------------

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  name text not null default '',
  email text not null,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- themes
-- ---------------------------------------------------------------------------

create table if not exists public.themes (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  thumbnail_url text,
  preview_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger themes_set_updated_at
  before update on public.themes
  for each row execute function public.set_updated_at();

insert into public.themes (name, slug, description, is_active)
values
  (
    'Grace',
    'grace',
    'Romântico, floral e elegante. Paleta suave de marfim, blush e dourado discreto.',
    true
  ),
  (
    'Black Tie',
    'black-tie',
    'Luxuoso, minimalista e sofisticado. Contraste de preto, champanhe e tipografia clássica.',
    true
  ),
  (
    'Garden',
    'garden',
    'Natural, leve e floral. Verdes suaves, luz e uma atmosfera ao ar livre.',
    true
  )
on conflict (slug) do nothing;

-- ---------------------------------------------------------------------------
-- weddings
-- ---------------------------------------------------------------------------

create table if not exists public.weddings (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  partner_one_name text not null,
  partner_two_name text not null,
  slug text not null unique,
  wedding_date date,
  ceremony_time time,
  ceremony_location text,
  party_location text,
  description text,
  cover_image text,
  status public.wedding_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint weddings_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')
);

create index if not exists weddings_owner_id_idx on public.weddings (owner_id);
create index if not exists weddings_status_idx on public.weddings (status);

create trigger weddings_set_updated_at
  before update on public.weddings
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- wedding_settings
-- ---------------------------------------------------------------------------

create table if not exists public.wedding_settings (
  id uuid primary key default gen_random_uuid(),
  wedding_id uuid not null unique references public.weddings (id) on delete cascade,
  theme_id uuid references public.themes (id) on delete set null,
  primary_color text,
  secondary_color text,
  font_family text,
  show_countdown boolean not null default true,
  show_gallery boolean not null default true,
  show_story boolean not null default true,
  show_rsvp boolean not null default true,
  show_gifts boolean not null default true,
  show_messages boolean not null default true,
  show_map boolean not null default true,
  show_music boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger wedding_settings_set_updated_at
  before update on public.wedding_settings
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- guests
-- ---------------------------------------------------------------------------

create table if not exists public.guests (
  id uuid primary key default gen_random_uuid(),
  wedding_id uuid not null references public.weddings (id) on delete cascade,
  name text not null,
  email text,
  phone text,
  group_name text,
  status public.guest_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists guests_wedding_id_idx on public.guests (wedding_id);

create trigger guests_set_updated_at
  before update on public.guests
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- rsvp
-- ---------------------------------------------------------------------------

create table if not exists public.rsvp (
  id uuid primary key default gen_random_uuid(),
  wedding_id uuid not null references public.weddings (id) on delete cascade,
  guest_id uuid references public.guests (id) on delete set null,
  response public.rsvp_response not null default 'pending',
  message text,
  responded_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists rsvp_wedding_id_idx on public.rsvp (wedding_id);
create index if not exists rsvp_guest_id_idx on public.rsvp (guest_id);

create trigger rsvp_set_updated_at
  before update on public.rsvp
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- photos
-- ---------------------------------------------------------------------------

create table if not exists public.photos (
  id uuid primary key default gen_random_uuid(),
  wedding_id uuid not null references public.weddings (id) on delete cascade,
  storage_path text not null,
  url text not null,
  caption text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists photos_wedding_id_idx on public.photos (wedding_id);

create trigger photos_set_updated_at
  before update on public.photos
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- gifts
-- ---------------------------------------------------------------------------

create table if not exists public.gifts (
  id uuid primary key default gen_random_uuid(),
  wedding_id uuid not null references public.weddings (id) on delete cascade,
  name text not null,
  description text,
  image_url text,
  price numeric(12, 2),
  quantity integer not null default 1,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists gifts_wedding_id_idx on public.gifts (wedding_id);

create trigger gifts_set_updated_at
  before update on public.gifts
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- gift_contributions
-- ---------------------------------------------------------------------------

create table if not exists public.gift_contributions (
  id uuid primary key default gen_random_uuid(),
  gift_id uuid not null references public.gifts (id) on delete cascade,
  guest_name text not null,
  guest_email text,
  amount numeric(12, 2) not null,
  status public.contribution_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists gift_contributions_gift_id_idx on public.gift_contributions (gift_id);

create trigger gift_contributions_set_updated_at
  before update on public.gift_contributions
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- messages
-- ---------------------------------------------------------------------------

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  wedding_id uuid not null references public.weddings (id) on delete cascade,
  guest_name text not null,
  message text not null,
  is_approved boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists messages_wedding_id_idx on public.messages (wedding_id);

create trigger messages_set_updated_at
  before update on public.messages
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- wedding_sections
-- ---------------------------------------------------------------------------

create table if not exists public.wedding_sections (
  id uuid primary key default gen_random_uuid(),
  wedding_id uuid not null references public.weddings (id) on delete cascade,
  section_type text not null,
  title text,
  content text,
  is_visible boolean not null default true,
  sort_order integer not null default 0,
  settings jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint wedding_sections_type_check check (
    section_type in (
      'hero',
      'story',
      'countdown',
      'gallery',
      'ceremony',
      'party',
      'map',
      'rsvp',
      'gifts',
      'messages',
      'accommodation',
      'dress_code',
      'custom'
    )
  )
);

create index if not exists wedding_sections_wedding_id_idx on public.wedding_sections (wedding_id);

create trigger wedding_sections_set_updated_at
  before update on public.wedding_sections
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Auth: criar profile automaticamente
-- ---------------------------------------------------------------------------

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (user_id, name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'name', ''),
    coalesce(new.email, '')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Wedding: settings e seções padrão
-- ---------------------------------------------------------------------------

create or replace function public.handle_new_wedding()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  default_theme_id uuid;
begin
  select id into default_theme_id
  from public.themes
  where slug = 'grace' and is_active = true
  limit 1;

  insert into public.wedding_settings (wedding_id, theme_id)
  values (new.id, default_theme_id);

  insert into public.wedding_sections (wedding_id, section_type, title, sort_order, is_visible)
  values
    (new.id, 'hero', 'Hero', 0, true),
    (new.id, 'story', 'Nossa história', 1, true),
    (new.id, 'countdown', 'Contagem regressiva', 2, true),
    (new.id, 'ceremony', 'Cerimônia', 3, true),
    (new.id, 'party', 'Festa', 4, true),
    (new.id, 'map', 'Localização', 5, true),
    (new.id, 'gallery', 'Galeria', 6, true),
    (new.id, 'rsvp', 'Confirmação de presença', 7, true),
    (new.id, 'gifts', 'Lista de presentes', 8, true),
    (new.id, 'messages', 'Mural de recados', 9, true);

  return new;
end;
$$;

drop trigger if exists on_wedding_created on public.weddings;
create trigger on_wedding_created
  after insert on public.weddings
  for each row execute function public.handle_new_wedding();

-- ---------------------------------------------------------------------------
-- RLS helpers (security definer para evitar recursão)
-- ---------------------------------------------------------------------------

create or replace function public.is_wedding_owner(p_wedding_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.weddings
    where id = p_wedding_id
      and owner_id = auth.uid()
  );
$$;

create or replace function public.can_view_wedding(p_wedding_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.weddings
    where id = p_wedding_id
      and (status = 'published' or owner_id = auth.uid())
  );
$$;

create or replace function public.is_published_wedding(p_wedding_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.weddings
    where id = p_wedding_id
      and status = 'published'
  );
$$;

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.themes enable row level security;
alter table public.weddings enable row level security;
alter table public.wedding_settings enable row level security;
alter table public.guests enable row level security;
alter table public.rsvp enable row level security;
alter table public.photos enable row level security;
alter table public.gifts enable row level security;
alter table public.gift_contributions enable row level security;
alter table public.messages enable row level security;
alter table public.wedding_sections enable row level security;

-- profiles
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles for select
  to authenticated
  using (user_id = auth.uid());

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles for insert
  to authenticated
  with check (user_id = auth.uid());

-- themes (catálogo público)
drop policy if exists "themes_public_read" on public.themes;
create policy "themes_public_read"
  on public.themes for select
  using (is_active = true);

-- weddings
drop policy if exists "weddings_owner_select" on public.weddings;
create policy "weddings_owner_select"
  on public.weddings for select
  using (owner_id = auth.uid() or status = 'published');

drop policy if exists "weddings_owner_insert" on public.weddings;
create policy "weddings_owner_insert"
  on public.weddings for insert
  to authenticated
  with check (owner_id = auth.uid());

drop policy if exists "weddings_owner_update" on public.weddings;
create policy "weddings_owner_update"
  on public.weddings for update
  to authenticated
  using (owner_id = auth.uid())
  with check (owner_id = auth.uid());

drop policy if exists "weddings_owner_delete" on public.weddings;
create policy "weddings_owner_delete"
  on public.weddings for delete
  to authenticated
  using (owner_id = auth.uid());

-- wedding_settings
drop policy if exists "wedding_settings_select" on public.wedding_settings;
create policy "wedding_settings_select"
  on public.wedding_settings for select
  using (public.can_view_wedding(wedding_id));

drop policy if exists "wedding_settings_owner_write" on public.wedding_settings;
create policy "wedding_settings_owner_all"
  on public.wedding_settings for all
  to authenticated
  using (public.is_wedding_owner(wedding_id))
  with check (public.is_wedding_owner(wedding_id));

-- guests (nunca público — dados pessoais)
drop policy if exists "guests_owner_all" on public.guests;
create policy "guests_owner_all"
  on public.guests for all
  to authenticated
  using (public.is_wedding_owner(wedding_id))
  with check (public.is_wedding_owner(wedding_id));

-- rsvp
drop policy if exists "rsvp_owner_select" on public.rsvp;
create policy "rsvp_owner_select"
  on public.rsvp for select
  to authenticated
  using (public.is_wedding_owner(wedding_id));

drop policy if exists "rsvp_owner_write" on public.rsvp;
create policy "rsvp_owner_write"
  on public.rsvp for all
  to authenticated
  using (public.is_wedding_owner(wedding_id))
  with check (public.is_wedding_owner(wedding_id));

drop policy if exists "rsvp_public_insert" on public.rsvp;
create policy "rsvp_public_insert"
  on public.rsvp for insert
  to anon, authenticated
  with check (public.is_published_wedding(wedding_id));

-- photos
drop policy if exists "photos_select" on public.photos;
create policy "photos_select"
  on public.photos for select
  using (public.can_view_wedding(wedding_id));

drop policy if exists "photos_owner_write" on public.photos;
create policy "photos_owner_write"
  on public.photos for all
  to authenticated
  using (public.is_wedding_owner(wedding_id))
  with check (public.is_wedding_owner(wedding_id));

-- gifts
drop policy if exists "gifts_select" on public.gifts;
create policy "gifts_select"
  on public.gifts for select
  using (
    public.is_wedding_owner(wedding_id)
    or (public.is_published_wedding(wedding_id) and is_active = true)
  );

drop policy if exists "gifts_owner_write" on public.gifts;
create policy "gifts_owner_write"
  on public.gifts for all
  to authenticated
  using (public.is_wedding_owner(wedding_id))
  with check (public.is_wedding_owner(wedding_id));

-- gift_contributions
drop policy if exists "gift_contributions_owner_select" on public.gift_contributions;
create policy "gift_contributions_owner_select"
  on public.gift_contributions for select
  to authenticated
  using (
    exists (
      select 1
      from public.gifts g
      where g.id = gift_id
        and public.is_wedding_owner(g.wedding_id)
    )
  );

drop policy if exists "gift_contributions_public_insert" on public.gift_contributions;
create policy "gift_contributions_public_insert"
  on public.gift_contributions for insert
  to anon, authenticated
  with check (
    exists (
      select 1
      from public.gifts g
      where g.id = gift_id
        and g.is_active = true
        and public.is_published_wedding(g.wedding_id)
    )
  );

-- messages
drop policy if exists "messages_select" on public.messages;
create policy "messages_select"
  on public.messages for select
  using (
    public.is_wedding_owner(wedding_id)
    or (public.is_published_wedding(wedding_id) and is_approved = true)
  );

drop policy if exists "messages_owner_write" on public.messages;
create policy "messages_owner_write"
  on public.messages for all
  to authenticated
  using (public.is_wedding_owner(wedding_id))
  with check (public.is_wedding_owner(wedding_id));

drop policy if exists "messages_public_insert" on public.messages;
create policy "messages_public_insert"
  on public.messages for insert
  to anon, authenticated
  with check (public.is_published_wedding(wedding_id));

-- wedding_sections
drop policy if exists "wedding_sections_select" on public.wedding_sections;
create policy "wedding_sections_select"
  on public.wedding_sections for select
  using (
    public.is_wedding_owner(wedding_id)
    or (public.is_published_wedding(wedding_id) and is_visible = true)
  );

drop policy if exists "wedding_sections_owner_write" on public.wedding_sections;
create policy "wedding_sections_owner_write"
  on public.wedding_sections for all
  to authenticated
  using (public.is_wedding_owner(wedding_id))
  with check (public.is_wedding_owner(wedding_id));

-- ---------------------------------------------------------------------------
-- Storage buckets (estrutura para upload futuro)
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  (
    'wedding-covers',
    'wedding-covers',
    true,
    5242880,
    array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
  ),
  (
    'wedding-photos',
    'wedding-photos',
    true,
    8388608,
    array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
  ),
  (
    'avatars',
    'avatars',
    true,
    2097152,
    array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
  ),
  (
    'theme-assets',
    'theme-assets',
    true,
    5242880,
    array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/svg+xml']
  )
on conflict (id) do nothing;

-- Leitura pública dos assets
drop policy if exists "Public read wedding-covers" on storage.objects;
create policy "Public read wedding-covers"
  on storage.objects for select
  using (bucket_id = 'wedding-covers');

drop policy if exists "Public read wedding-photos" on storage.objects;
create policy "Public read wedding-photos"
  on storage.objects for select
  using (bucket_id = 'wedding-photos');

drop policy if exists "Public read avatars" on storage.objects;
create policy "Public read avatars"
  on storage.objects for select
  using (bucket_id = 'avatars');

drop policy if exists "Public read theme-assets" on storage.objects;
create policy "Public read theme-assets"
  on storage.objects for select
  using (bucket_id = 'theme-assets');

-- Upload autenticado: pasta = wedding_id (covers/photos) ou user_id (avatars)
drop policy if exists "Owners upload wedding-covers" on storage.objects;
create policy "Owners upload wedding-covers"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'wedding-covers'
    and public.is_wedding_owner((storage.foldername(name))[1]::uuid)
  );

drop policy if exists "Owners update wedding-covers" on storage.objects;
create policy "Owners update wedding-covers"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'wedding-covers'
    and public.is_wedding_owner((storage.foldername(name))[1]::uuid)
  );

drop policy if exists "Owners delete wedding-covers" on storage.objects;
create policy "Owners delete wedding-covers"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'wedding-covers'
    and public.is_wedding_owner((storage.foldername(name))[1]::uuid)
  );

drop policy if exists "Owners upload wedding-photos" on storage.objects;
create policy "Owners upload wedding-photos"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'wedding-photos'
    and public.is_wedding_owner((storage.foldername(name))[1]::uuid)
  );

drop policy if exists "Owners update wedding-photos" on storage.objects;
create policy "Owners update wedding-photos"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'wedding-photos'
    and public.is_wedding_owner((storage.foldername(name))[1]::uuid)
  );

drop policy if exists "Owners delete wedding-photos" on storage.objects;
create policy "Owners delete wedding-photos"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'wedding-photos'
    and public.is_wedding_owner((storage.foldername(name))[1]::uuid)
  );

drop policy if exists "Users upload avatars" on storage.objects;
create policy "Users upload avatars"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Users update avatars" on storage.objects;
create policy "Users update avatars"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Users delete avatars" on storage.objects;
create policy "Users delete avatars"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- Endurece o insert público de recados e adiciona limites + índice.

drop policy if exists "messages_public_insert" on public.messages;

create policy "messages_public_insert"
  on public.messages for insert
  to anon, authenticated
  with check (
    public.is_published_wedding(wedding_id)
    and is_approved = false
  );

alter table public.messages
  drop constraint if exists messages_guest_name_length,
  drop constraint if exists messages_message_length;

alter table public.messages
  add constraint messages_guest_name_length
    check (char_length(guest_name) between 2 and 80),
  add constraint messages_message_length
    check (char_length(message) between 1 and 500);

create index if not exists messages_wedding_approved_created_idx
  on public.messages (wedding_id, is_approved, created_at desc);

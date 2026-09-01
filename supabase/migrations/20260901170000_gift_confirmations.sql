-- Confirmações públicas de presentes: nome do convidado, visível só para o casal.

alter table public.gift_contributions
  drop constraint if exists gift_contributions_guest_name_length;

alter table public.gift_contributions
  add constraint gift_contributions_guest_name_length
    check (char_length(guest_name) between 2 and 80);

drop policy if exists "gift_contributions_public_insert" on public.gift_contributions;
create policy "gift_contributions_public_insert"
  on public.gift_contributions for insert
  to anon, authenticated
  with check (
    guest_email is null
    and status = 'completed'
    and exists (
      select 1
      from public.gifts g
      where g.id = gift_id
        and g.is_active = true
        and public.is_published_wedding(g.wedding_id)
    )
  );

drop policy if exists "gift_contributions_owner_delete" on public.gift_contributions;
create policy "gift_contributions_owner_delete"
  on public.gift_contributions for delete
  to authenticated
  using (
    exists (
      select 1
      from public.gifts g
      where g.id = gift_id
        and public.is_wedding_owner(g.wedding_id)
    )
  );

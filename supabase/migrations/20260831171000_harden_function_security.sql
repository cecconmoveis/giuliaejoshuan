-- Endurece funções usadas em triggers e RLS.

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.handle_new_wedding() from public, anon, authenticated;

revoke execute on function public.is_wedding_owner(uuid) from public;
revoke execute on function public.can_view_wedding(uuid) from public;
revoke execute on function public.is_published_wedding(uuid) from public;

grant execute on function public.is_wedding_owner(uuid) to authenticated;
grant execute on function public.can_view_wedding(uuid) to anon, authenticated;
grant execute on function public.is_published_wedding(uuid) to anon, authenticated;

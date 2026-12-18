create or replace function public.tadaa_admin_list_partner_applications()
returns table (
  id uuid,
  business_name text,
  contact_name text,
  email text,
  phone text,
  area text,
  website text,
  message text,
  status text,
  created_at timestamptz
)
language plpgsql
security definer
set search_path = ''
as $$
begin
  if coalesce(auth.jwt() ->> 'role', '') <> 'service_role' then
    raise exception 'Not authorized' using errcode = '42501';
  end if;
  return query
    select a.id, a.business_name, a.contact_name, a.email, a.phone,
           a.area, a.website, a.message, a.status, a.created_at
    from tadaa_private.partner_applications a
    order by a.created_at desc
    limit 250;
end;
$$;

create or replace function public.tadaa_admin_update_partner_application(
  p_id uuid,
  p_status text
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if coalesce(auth.jwt() ->> 'role', '') <> 'service_role' then
    raise exception 'Not authorized' using errcode = '42501';
  end if;
  if p_status not in ('reviewing','approved','rejected') then
    raise exception 'Invalid status';
  end if;
  update tadaa_private.partner_applications
     set status = p_status
   where id = p_id;
  return found;
end;
$$;
revoke all on function public.tadaa_admin_list_partner_applications() from public, anon, authenticated;
revoke all on function public.tadaa_admin_update_partner_application(uuid,text) from public, anon, authenticated;
grant execute on function public.tadaa_admin_list_partner_applications() to service_role;
grant execute on function public.tadaa_admin_update_partner_application(uuid,text) to service_role;

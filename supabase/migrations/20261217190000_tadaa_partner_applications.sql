-- Private intake for TADAA restaurant partner applications.
-- No public or authenticated table access. Writes only through a narrow server-only RPC.
create schema if not exists tadaa_private;
revoke all on schema tadaa_private from public, anon, authenticated;

create table if not exists tadaa_private.partner_applications (
  id uuid primary key default gen_random_uuid(),
  business_name text not null,
  contact_name text not null,
  email text not null,
  phone text not null,
  area text not null,
  website text,
  message text,
  status text not null default 'pending' check (status in ('pending','reviewing','approved','rejected')),
  ip_hash text not null check (ip_hash ~ '^[0-9a-f]{64}$'),
  created_at timestamptz not null default now()
);
alter table tadaa_private.partner_applications enable row level security;
revoke all on tadaa_private.partner_applications from public, anon, authenticated, service_role;
create index if not exists partner_applications_created_at_idx
  on tadaa_private.partner_applications (created_at desc);
create index if not exists partner_applications_ip_created_idx
  on tadaa_private.partner_applications (ip_hash, created_at desc);

create or replace function public.submit_tadaa_partner_application(
  p_business_name text,
  p_contact_name text,
  p_email text,
  p_phone text,
  p_area text,
  p_website text,
  p_message text,
  p_ip_hash text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_id uuid;
begin
  if coalesce(auth.jwt() ->> 'role', '') <> 'service_role' then
    raise exception 'Not authorized' using errcode = '42501';
  end if;

  if p_business_name is null or length(btrim(p_business_name)) not between 2 and 120
     or p_contact_name is null or length(btrim(p_contact_name)) not between 2 and 100
     or p_email is null or length(btrim(p_email)) not between 5 and 254
     or p_email !~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\\.[A-Z]{2,}$'
     or p_phone is null or length(btrim(p_phone)) not between 7 and 30
     or p_area is null or length(btrim(p_area)) not between 2 and 100
     or coalesce(length(p_website),0) > 200
     or coalesce(length(p_message),0) > 1000
     or p_ip_hash is null or p_ip_hash !~ '^[0-9a-f]{64}$' then
    raise exception 'Invalid application';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_ip_hash, 0));
  if (select count(*) from tadaa_private.partner_applications
      where ip_hash = p_ip_hash and created_at > now() - interval '24 hours') >= 3 then
    raise exception 'Application limit reached' using errcode = 'P0001';
  end if;

  insert into tadaa_private.partner_applications
    (business_name, contact_name, email, phone, area, website, message, ip_hash)
  values
    (btrim(p_business_name), btrim(p_contact_name), lower(btrim(p_email)),
     btrim(p_phone), btrim(p_area), nullif(btrim(coalesce(p_website,'')), ''),
     nullif(btrim(coalesce(p_message,'')), ''), p_ip_hash)
  returning id into v_id;

  return v_id;
end;
$$;

revoke all on function public.submit_tadaa_partner_application(text,text,text,text,text,text,text,text)
  from public, anon, authenticated;
grant execute on function public.submit_tadaa_partner_application(text,text,text,text,text,text,text,text)
  to service_role;
